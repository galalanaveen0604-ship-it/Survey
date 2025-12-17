/*global QUnit*/

sap.ui.define([
	"org/index/it/survey/controller/healthsurvey.controller"
], function (Controller) {
	"use strict";

	QUnit.module("healthsurvey Controller");

	QUnit.test("I should test the healthsurvey controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
