$("#btnSave").click(function (event) {
    event.preventDefault();

    var IMUpload = $("#itemEnableUpload").prop("checked") ? 'Y' : 'N';
    var IMApproval = $("#itemEnableApproval").prop("checked") ? 'Y' : 'N';

    var RoutUpload = $("#routingEnableUpload").prop("checked") ? 'Y' : 'N';
    var RoutApproval = $("#routingEnableApproval").prop("checked") ? 'Y' : 'N';
    var DocMasterId = parseInt($("#DocMasterId").val()) || 0;
    var rowData = {
        iM_Global_Upload: IMUpload,
        iM_Global_Approval: IMApproval,
        rout_Global_Upload: RoutUpload,
        rout_Global_Approval: RoutApproval,
        docMasterId: DocMasterId
    };
    console.log("Sending Data:", rowData);
   
    console.log("Sending DocMasterId:", DocMasterId);
    api.post("/documentmaster/PostDocMaster", rowData).then((data) => {
        //console.log("API Response:", data);
        //var returnedId = data.docMasterId || data.DocMasterId;
        //if (returnedId !== undefined && returnedId !== null) {
        //    $("#DocMasterId").val(returnedId);
           
        //}
        //console.log("Updated Hidden ID:", $("#DocMasterId").val());
        loadflags();

        //alert("Document Master Settings Saved Successfully");

        // console.log("Response:", data);

    })
        .catch((error) => {
            console.log("POST Error:", error);

           // AppUtil.HandleError("DocumentMaster", error);

        });
});

$(document).ready(function () {

    loadflags();
});


function loadflags() {
    $('#preloaderblurred').show();
   /// $("#btnSave").prop("disabled", true);
    api.getbulk("/documentMaster/GetDocMaster").then((data) => {
        if (data.length === 0) {
            $("#itemEnableUpload").prop("checked") = false;
            $("#itemEnableApproval").prop("checked") = false;
            $("#routingEnableUpload").prop("checked") = false;
            $("#routingEnableApproval").prop("checked") = false;
            $("#DocMasterId").val(0);
        }
        else {
            data = data[0];
            $("#DocMasterId").val(data.docMasterId);
            if (data.iM_Global_Upload === "Y") {
                $("#itemEnableUpload").prop("checked", true);


            }
            else {
                $("#itemEnableUpload").prop("checked", false);


            }


            if (data.iM_Global_Upload === "Y" && data.iM_Global_Approval === "Y") {
                $("#btnapproveallitemmaster").prop("disabled", true);
                $("#btnapproveallmasterdocs").prop("disabled", false);
            }
            else {
                $("#btnapproveallitemmaster").prop("disabled", false);
                $("#btnapproveallmasterdocs").prop("disabled", true);
            }
            








            if (data.iM_Global_Approval === "Y") {
                    $("#itemEnableApproval").prop("checked", true);
                }
                else {
                    $("#itemEnableApproval").prop("checked", false);
            }

           


           if (data.iM_Global_Approval === "Y") {
                
                $("#btnapproveallitemmaster").prop("disabled", false);
                $("#btnapproveallmasterdocs").prop("disabled", true);
                

            }
            else {

                $("#btnapproveallitemmaster").prop("disabled", true);
                $("#btnapproveallmasterdocs").prop("disabled", false);
                

            }


            if (data.iM_Global_Approval === "Y" && data.iM_Global_Upload === "Y") {
                $("#btnapproveallitemmaster").prop("disabled", true);
                $("#btnapproveallmasterdocs").prop("disabled", false);
            }
            else {
                $("#btnapproveallitemmaster").prop("disabled", false);
                $("#btnapproveallmasterdocs").prop("disabled", true);
            }
            






            if (data.rout_Global_Upload === "Y") {

                    $("#routingEnableUpload").prop("checked", true);
                }
                else {
                    $("#routingEnableUpload").prop("checked", false);
            }

            if (data.rout_Global_Upload === "Y" && data.rout_Global_Approval === "Y") {
                $("#btnapproveallroutingmcdata").prop("disabled", true);
                $("#approveallroutingmcdocs").prop("disabled", false);
            }
            else {
                $("#btnapproveallroutingmcdata").prop("disabled", false);
                $("#approveallroutingmcdocs").prop("disabled", true);
            }






                if (data.rout_Global_Approval === "Y") {
                    $("#routingEnableApproval").prop("checked", true);
                }
                else {
                    $("#routingEnableApproval").prop("checked", false);
            }


            if (data.rout_Global_Approval === "Y") {
                $("#btnapproveallroutingmcdata").prop("disabled", false);
                $("#approveallroutingmcdocs").prop("disabled", true);
            }
            else {
                $("#btnapproveallroutingmcdata").prop("disabled", true);
                $("#approveallroutingmcdocs").prop("disabled", false);
            }


            if (data.rout_Global_Approval === "Y" && data.rout_Global_Upload === "Y") {
                $("#btnapproveallroutingmcdata").prop("disabled", true);
                $("#approveallroutingmcdocs").prop("disabled", false);
            }
            else {
                $("#btnapproveallroutingmcdata").prop("disabled", false);
                $("#approveallroutingmcdocs").prop("disabled", true);
            }






            }
            console.log("GET API RESPONSE:", data);
            $('#preloaderblurred').hide();
        })
        .catch((error) => {
        $('#preloaderblurred').hide();
        console.log(error);
    });

     
}