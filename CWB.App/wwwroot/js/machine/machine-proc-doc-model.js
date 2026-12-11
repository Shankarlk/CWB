var MachineProcDocUtil = {
    LoadMachineProcDocList: (machineId) => {
        var newNamevalidate = document.getElementById('ProcDocTypeId');
        newNamevalidate.style.border = '';
        $("#ProcMcId").val(machineId);
        api.get("/Machine/GetMcProcDocList?mcId=" + machineId).then((data) => {
            var tablebody = $("#tbl-machine-proc-doc-list tbody");
            $(tablebody).html("");//empty tbody
            for (i = 0; i < data.length; i++) {
                $(tablebody).append(AppUtil.ProcessTemplateData("template-machine-proc-doc", data[i]));
            }
        }).catch((error) => {

        });
    },
    LoadMachineDocType: (machineId) => {
        api.get("/masters/DocTypes/" + machineId).then((data) => {
            var docTypeSelect = $("#ProcDocTypeId");
            $(docTypeSelect).html("");
            $(docTypeSelect).append('<option value="' + 0 + '">--Select Document Type--</option>');
            for (i = 0; i < data.length; i++) {
                $(docTypeSelect).append('<option value="' + data[i].documentTypeId + '">' + data[i].documentName + '</option>');
            }
        }).catch((error) => {

        });
    },
    ResetMachineProcDocForm: () => {
        $("#MachineProcDocumentId").val(0);
        $("#MachineProcDocumentTypeId").val("");
        $("#IsMachineProcDocumentMandatory").prop('checked', false).change();
        $("#frmMachineProcsDoc").resetValidation();

    },
    ResetMachineProcDocType: () => {
        //reset table
        var tablebody = $("#tbl-machine-proc-doc-list tbody");
        $(tablebody).html("");//empty tbody
        var docTypeSelect = $("#MachineProcDocumentTypeId");
        $(docTypeSelect).html("");
    }
};


$("#btnMachineProDocSubmit").secureClick(function () {

    var mctypeid = parseInt($("#MachineMachineId").val());

    if (!mctypeid || mctypeid == 0) {
        alert("Please Save the Machine Type.");
        return false;
    }

    var mcTypeDocId = parseInt($("#ProcSlNoDocId").val()) || 0;
    var isEdit = mcTypeDocId > 0;

    var docTypeid = parseInt($("#ProcDocTypeId").val());

    // Document Type validation only for Add
    if (!isEdit && (!docTypeid || docTypeid == 0)) {
        $("#ProcDocTypeId").css("border", "2px solid red");
        return false;
    }

    var mandatory = $("#ProcManChK").prop("checked") ? "Y" : "N";

    $("#ProcMan").val(mandatory);

    var today = new Date();
    var deletionDate = today.toISOString().split('T')[0];

    var rowData = {
        mcSlNoDocListId: mcTypeDocId,
        mcId: mctypeid,
        documentTypeId: docTypeid,
        mandatory: mandatory,
        updatedBy: 0,
        updatedOn: deletionDate
    };

    // Common Save function
    function SaveMcProcDocument() {

        api.post("/Machine/PostMcProcDoc", rowData).then((data) => {

            MachineProcDocUtil.LoadMachineProcDocList(mctypeid);

            // Clear fields
            $("#ProcManChK").prop("checked", false);
            $("#ProcSlNoDocId").val(0);
            $("#ProcDocTypeId").val(0);

            // Restore Add mode
            $("#btnMachineProDocSubmit").text("Add");
            $("#ProcDocTypeId").prop("disabled", false);

            $("#Text-Error").text("");

        }).catch((error) => {
            console.log(error);
        });
    }

    if (isEdit) {

        // Edit Mandatory only
        SaveMcProcDocument();

    } else {

        // Check duplicate only when adding
        api.getbulk(
            "/Machine/CheckDocumentTypeInMachineProc?documentTypeId="
            + docTypeid + "&mcId=" + mctypeid
        ).then((data) => {

            if (data == true) {
                SaveMcProcDocument();
            } else {
                $("#Error")
                    .text("This Entry Is Already in The List")
                    .css("color", "red");
            }

        }).catch((error) => {
            console.log(error);
        });
    }

});


$("#tbl-machine-proc-doc-list").on("click", "button.edit", function () {

    var docid = $(this).data("id");
    var doctypeId = $(this).data("doctypeid");
    var docMandatory = $(this).data("mandatory");

    $("#ProcDocTypeId").val(doctypeId);

    // Disable Document Type during editing
    $("#ProcDocTypeId").prop("disabled", true);

    if (docMandatory == "Y") {
        $("#ProcManChK").prop("checked", true);
    } else {
        $("#ProcManChK").prop("checked", false);
    }

    $("#ProcSlNoDocId").val(docid);

    // Change Add button to Save
    $("#btnMachineProDocSubmit").text("Save");

});
function DeleteMcProcDoc(element) {

    var relatedTarget = $(element);
    var doclistid = relatedTarget.data("id");
    var doctypeId = relatedTarget.data("doctypeid");
    api.get("/masters/CheckDocTypeInDocList?docTypeid=" + doctypeId).then((data) => {
        if (data) {
            if (doclistid != 0) {
                var confrimval = confirm("Do You Want This Document Type.");
                if (confrimval) {
                    api.get("/Machine/DeleteMcProcDoc?mcSlNoDocListId=" + doclistid).then((data) => {
                        //console.log(data);
                        var mctypeid = parseInt($("#MachineMachineId").val());
                        MachineProcDocUtil.LoadMachineProcDocList(mctypeid);
                    }).catch((error) => {
                        //console.log(error);
                    });
                }
            } else {
                alert("This Document Type Do Not Have Document.");
            }
        } else {
            alert("Deletion of This can be done after files with the Extn are deleted from the System");
        }
    }).catch((error) => {

    });
}