$('#adtimc').on('show.bs.modal', function (event) {
    loadItemMasterDocList();
    loadDocTypes();
    loadMasterContent();
});

function loadItemMasterDocList() {
    var tablebody = $("#MasterDocList tbody");
    $(tablebody).html("");//empty tbody

    api.getbulk("/masters/GetAllItemMasterDocLists").then((data) => {
        if (data.length === 0) {
            // 2. Insert the "No Records Found" row
            // We assume a standard table has a 6-column span (adjust 'colspan' as needed for your table)
            const noRecordsRow = `
                <tr>
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $(tablebody).append(noRecordsRow);
        }
        for (i = 0; i < data.length; i++) {
            var tBody = ProcessTemplateDataNew("MasterDocRow", data[i]);
            $(tablebody).append(tBody);
            console.log(tBody);
        }
    }).catch((error) => {
        console.log(error);
    });
}

function loadDocTypes() {
    var selElem = $('#DocTypeName');
    selElem.html('');
    api.getbulk("/masters/DocTypes").then((data) => {

        div_data = "<option value='" + 0 + "'>" + "--Select--" + "</option>";
        selElem.append(div_data);
        for (i = 0; i < data.length; i++) {
            div_data = "<option value='" + data[i].documentTypeId + "'>" + data[i].documentName + "</option>";
            selElem.append(div_data);
        }
    });
}

function loadMasterContent() {
    var selElem = $('#MasterContent');
    selElem.html('');
    api.getbulk("/masters/ItemMasterContent").then((data) => {

        div_data = "<option value='" + 0 + "'>" + "--Select--" + "</option>";
        selElem.append(div_data);
        for (i = 0; i < data.length; i++) {
            div_data = "<option value='" + data[i].itemMasterContentId + "'>" + data[i].contentDesc + "</option>";
            selElem.append(div_data);
        }
    });
}

function ProcessTemplateDataNew(templateId, dataObj) {
    //debugger;
    var templateElement = $("#" + templateId).html();
    ////console.log(templateId);
   // templateElement = templateElement.replaceAll("{partType}", partType)
    for (var key in dataObj) {
        ////console.log(key + " " + dataObj[key]);
        templateElement = templateElement.replaceAll("{" + key + "}", dataObj[key])
    }
    // console.log(templateElement);
    return templateElement;
}



$("#AddToMasterDocList").click(function (event) {

    event.preventDefault();

    var mode = $(this).data("mode") || "add";

    var mkID = parseInt($("#SetPreferedMKId").val());
    var DocTypeName = parseInt($("#DocTypeName").val());
    var MasterContent = parseInt($("#MasterContent").val());
    var ItemDocId = parseInt($("#ItemDocId").val());

    var mandatory = $("#DocUploadMandatory").prop("checked") ? 'Y' : 'N';

    // Validation
    if (MasterContent == 0) {
        $("#MasterContent").css('border', '2px solid red');
        return false;
    } else {
        $("#MasterContent").css('border', '');
    }

    if (DocTypeName == 0) {
        $("#DocTypeName").css('border', '2px solid red');
        return false;
    } else {
        $("#DocTypeName").css('border', '');
    }

    var today = new Date();
    var deletionDate = today.toISOString().split('T')[0];

    var rowData = {
        ItemMasterDocListId: ItemDocId,
        ContentId: MasterContent,
        DocumentTypeId: DocTypeName,
        Mandatory: mandatory,
        UpdatedOn: deletionDate
    };

    // Check duplicate only when adding
    if (mode === "edit") {

        // Edit: update existing record
        // DocumentType and MasterContent remain unchanged.

        api.post("/masters/PostItemMasterDocList", rowData)
            .then((data) => {

                ResetItemMasterDocForm();
                loadItemMasterDocList();

                $("#Text-Error").text("");

            })
            .catch((error) => {
                AppUtil.HandleError("FormEditMakeFrom", error);
            });

    } else {

        // Add: existing duplicate checking
        api.getbulk("/masters/CheckDocumentTypeInItemMaster?documentTypeId=" + DocTypeName + "&contentId=" + MasterContent)
            .then((data) => {

                if (data) {

                    api.post("/masters/PostItemMasterDocList", rowData)
                        .then((data) => {

                            ResetItemMasterDocForm();
                            loadItemMasterDocList();

                            $("#Text-Error").text("");

                        })
                        .catch((error) => {
                            AppUtil.HandleError("FormEditMakeFrom", error);
                        });

                } else {

                    $("#Text-Error")
                        .text("This Entry Is Already in The List")
                        .css('color', 'red');

                }

            })
            .catch((error) => {
                AppUtil.HandleError("FormEditMakeFrom", error);
            });
    }
});






function EditItemMasterDoc(element) {

    var relatedTarget = $(element);

    var mandatory = relatedTarget.data("mandatory");
    var mastercontent = relatedTarget.data("mastercontent");
    var masterdocid = relatedTarget.data("masterdocid");

    $("#ItemDocId").val(masterdocid);

    $("#DocTypeName").prop("disabled", true);
    $("#MasterContent").prop("disabled", true);

    $("#DocTypeName").val(relatedTarget.data("docname"));
    $("#MasterContent").val(mastercontent);

    $("#DocUploadMandatory").prop("checked", mandatory === 'Y');

    $("#AddToMasterDocList").text("Save");
    $("#AddToMasterDocList").data("mode", "edit");
}



function ResetItemMasterDocForm() {

    $("#ItemDocId").val(0);

    $("#DocTypeName").prop("disabled", false).val(0);

    $("#MasterContent").prop("disabled", false).val(0);

    $("#DocUploadMandatory").prop("checked", false);

    $("#AddToMasterDocList").text("Add to List");

    $("#AddToMasterDocList").data("mode", "add");

    $("#Text-Error").text("");
}




function DeleteItemMasterDoc(element) {
    var relatedTarget = $(element);
    var masterdocid = relatedTarget.data("masterdocid");
    var doctypeId = relatedTarget.data("docname");
    api.get("/masters/CheckDocTypeInDocList?docTypeid=" + doctypeId).then((data) => {
        // loadDocType(); 
        if (data) {
            let confirmval = confirm("Are your sure you want to delete this ?", "Yes", "No");
            if (confirmval) {
                api.get("/masters/DeleteItemMasterDocList?itemMasterDocListId=" + masterdocid).then((data) => {
                    loadItemMasterDocList();
                }).catch((error) => {

                });
            }
        } else {
            alert("Deletion of This can be done after files with the Extn are deleted from the System");
        }
    }).catch((error) => {

    });
}