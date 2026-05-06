import { pageTitle } from 'ember-page-title';
import { WelcomePage } from 'ember-welcome-page';
import { service } from '@ember/service';
import Helper from '@ember/component/helper';

class isActive extends Helper {
  @service router;
  compute() {
    this.router.isActive('index', { queryParams: { nothing: 123 } });
    return '';
  }
}

<template>
  {{pageTitle "EmberIsActiveSerializeExample"}}

  {{isActive}}

  {{outlet}}

  {{! The following component displays Ember's default welcome message. }}
  <WelcomePage @extension="gjs" />
  {{! Feel free to remove this! }}
</template>
