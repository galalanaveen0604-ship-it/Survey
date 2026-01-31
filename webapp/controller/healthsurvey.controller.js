sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("org.index.it.survey.controller.healthsurvey", {
        onInit() {
        },
        onClick(){
            var oRouter=this.getOwnerComponent().getRouter();
            oRouter.navTo("Routeaddressdetails");

        }

    });
});