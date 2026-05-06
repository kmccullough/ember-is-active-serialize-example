import Route from '@ember/routing/route';

import { service } from '@ember/service';

export default class ApplicationRoute extends Route {
  @service router;

  queryParams = {
    test: {
      refreshModel: true,
    },
  };

  deserializeQueryParam(value, urlKey, defaultValueType) {
    if (urlKey !== 'test') {
      return super.deserializeQueryParam(value, urlKey, defaultValueType);
    }
    return value?.split?.('-');
  }

  serializeQueryParam(value, urlKey, defaultValueType) {
    if (urlKey !== 'test') {
      return super.serializeQueryParam(value, urlKey, defaultValueType);
    }
    console.log('serializeQueryParam', typeof value, value);
    return value?.join?.('-');
  }

  beforeModel(transition) {
    super.beforeModel(transition);
    if (!transition.to.queryParams.test) {
      this.router.replaceWith({ queryParams: { test: [ 1, 2, 3 ] } });
    }
  }
}
