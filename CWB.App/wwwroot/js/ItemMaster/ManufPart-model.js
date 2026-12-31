//const { info } = require("toastr");

let existingpartdata = [] ;
let custRM = [];
let ownRM = [];
let ownRMSelected = false;
let tableHasOwnRMParts = false;
let dataWritten = false;

let makeFroms = new Array();
let boms = new Array();

let archive = 0;

var ContactsConstants = {
    MPMakeFromId: 0,
    DivisionId: 0
    
};

var MPRawMaterialUtil = {
    UpdateFormIDs: (data) => {
        $("#MPMakeFromId").val(data.mPMakeFromId);
    },
    UpdateMakeFromTableNew: (keyVals) => {
        //////debugger;
        var tablebody = $("#tbl-MakeFromRM tbody");
        var templateElement = $("#MakeFrom-template").html();
        //$(tablebody).html("");//empty tbody
        for (const pair of keyVals) {
            let key = pair[0];
            let val = pair[1];
            templateElement = templateElement.replaceAll("{" + key + "}", val);
        }
        $(tablebody).append(templateElement);
    },
    ClearMakefromTab: () => {
        $("#InputWeight").val("");
        $("#ScrapGenerated").val("");
        $("#QuantityPerInput").val("");
        $("#YieldNotes").val("");
        $("#MPMakeFromId").val("0");
        $('#PreferedRawMaterial').prop('checked', false);
    }
};
var MPBOMUtil = {
    UpdateFormIDs: (data) => {
        $("#MPBOMId").val(data.mPBOMId);
    },
    UpdateBOMTableNew: (keyVals) => {
        //////debugger;
        var tablebody = $("#tbl-BOM tbody");
        var templateElement = $("#BOM-template").html();
        //$(tablebody).html("");//empty tbody
        for (const pair of keyVals) {
            let key = pair[0];
            let val = pair[1];
            templateElement = templateElement.replaceAll("{" + key + "}", val);
            //$(tablebody).append(AppUtil.ProcessTemplateData("BOM-template", pair);
            //if (ContactsConstants.MPRawMeterialId == formData[i].mpMakeFromId) {
            // ManufPartFormUtil.PopulateForm(data[i]);
            //}
        }
        $(tablebody).append(templateElement);
    },
    ClearBOMTab: () => {
        $("#Quantity").val("");
        $("#MPBOMId").val("0");
    }
};

var ManufPartFormUtil = {

    UpdateFormIDs: (data) => {
        $("#ManufacturedPartNoDetailId").val(data.manufacturedPartNoDetailId);
        $("#PartId").val(data.partId);
    },
    PopulateForm: (data) => {
        $("#DivisionId").val(data.divisionId);
        $("#CompanyId").val(data.companyId);
        $("#CompanyType").val(data.companyType);
        $("#CompanyName").val(data.companyName);
        $("#DivisionName").val(data.divisionName);
        $("#Location").val(data.location);
        $("#Notes").val(data.notes);
    },
    ClearConstants: () => {
        ContactsConstants.MPRawMeterialId = 0;
    },
    
    ClearMainTab: () => {
        $("#ManufacturedPartNoDetailId").val("0");
        $("#CompanyId").val($("#CompanyId option:first").val()).trigger('change');
        $("#CompanyName").val("");
        $("#PartNo").val("");
        $("#RevNo").val("0")
        $("#RevDate").val(null);
        $("#PartDescription").val("");
        $("#UOMId").val("1");
        $("#FinishedWeight").val("");
        $("#StatusChangeReason").val("");
        $("PartId").val("0");
    },
    ConfirmDialog: (id, message) => {
        var result = confirm(message);
        //console.log("result " + result);
        if (result) {
            //console.log("clearing main tab ");
            ManufPartFormUtil.ClearMainTab();
            if (id == 1) {
                MPBOMUtil.ClearBOMTab();
                $("#TabHeadBOM").hide();
                $("#TabHeadMakefrom").show();
                //$('.nav-pills a[href="#tab-2"]').tab('show')
              //  $("#InputPartNo").val($("#PartNumber").val);
             //   $("#MFDescription").val($("#PartDescription").val);
            }
            else if (id == 2) {
                MPRawMaterialUtil.ClearMakefromTab();
                $("#TabHeadMakefrom").hide();
                $("#TabHeadBOM").show();
                //$('.nav-pills a[href="#tab-3"]').tab('show')
              //  $("#BOMPartNo").val($("#PartNumber").val);
              //  $("#BOMPartDesc").val($("#PartDescription").val);
            }
        }
        else {
            if (id == 1) {
                $("#ManufChildPart").prop("checked", false);
                $("#Assembly").prop("checked", true);
            }
            else //if (id == 2) 
            {
                $("#Assembly").prop("checked", false);
                $("#ManufChildPart").prop("checked", true);
            }
        }
    },
    ValidateMainTabForRadio: () => {
        if ($("#CompanyName").val().length != "") {
            return true;
        }
        if ($("#PartNo").val().length != "") {
            return true;
        }
        if ($("#PartDescription").val().length != "") {
            return true;
        }
        if ($("#RevNo").val().length != "") {
            return true;
        }
        return false;
    },
    ValidateManufPartDetails: (Mode) => { 
        var Message = "";
        var ManufacturedPartDetail = true;
        if ($("#PartNo").val().length == "") {
            ManufacturedPartDetail = false;
            Message += "Part No\n"
        }

        if ($("#PartDescription").val().length == "") {
            ManufacturedPartDetail = false;
            Message += "Part Desc\n"
        }
        if ($("#RevNo").val().length == "") {
            ManufacturedPartDetail = false;
            Message += "Rev No\n"
        }
       
        if (ManufacturedPartDetail == false && Mode == 1) {
            alert("Please Fill The Basic Information.");
            //alert(Message);
        }
        if (ManufacturedPartDetail == false && Mode == 2) {
            if ($("#PartNo").val().length == "") {
                ManufacturedPartDetail = false;
                var newNamevalidate = document.getElementById('PartNo');
                newNamevalidate.style.border = '2px solid red';
            }

            if ($("#PartDescription").val().length == "") {
                ManufacturedPartDetail = false;
                var newNamevalidate = document.getElementById('PartDescription');
                newNamevalidate.style.border = '2px solid red';
            }
            if ($("#FinishedWeight").val().length == "") {
                ManufacturedPartDetail = false;
                var newNamevalidate = document.getElementById('FinishedWeight');
                newNamevalidate.style.border = '2px solid red';
            }

            if ($("#FinalPartNosoldtoCustomer").prop("checked")) {

                var newNamevalidate = document.getElementById('PriceSettledwithCustomer_INR');
                newNamevalidate.style.border = '2px solid red';
            } else {
                // Optionally reset the border if unchecked
                var newNamevalidate = document.getElementById('PriceSettledwithCustomer_INR');
                newNamevalidate.style.border = '';
            }

            //alert("Please Fill The Basic Information.");
            //alert(Message);
        }
        return ManufacturedPartDetail;
        //return true;
    },
    ValidateMPMakeFrom: () => {
        var Message = "";
         var RawMeterial = true;
        if ($("#MFDescription").val().length == "") {
            RawMeterial = false;
            var newNamevalidate = document.getElementById('MFDescription');
            newNamevalidate.style.border = '2px solid red';
        }
        else {
            var newNamevalidate = document.getElementById('MFDescription');
            newNamevalidate.style.border = '';
        }
         if ($("#InputWeight").val().length == "") {
             RawMeterial = false;
             var newNamevalidate = document.getElementById('InputWeight');
             newNamevalidate.style.border = '2px solid red';
         }
         else {
             var newNamevalidate = document.getElementById('InputWeight');
             newNamevalidate.style.border = '';
         }
        if ($("#ScrapGenerated").val().length == "") {
            RawMeterial = false;
            var newNamevalidate = document.getElementById('ScrapGenerated');
            newNamevalidate.style.border = '2px solid red';
        }
        else {
            var newNamevalidate = document.getElementById('ScrapGenerated');
            newNamevalidate.style.border = '';
        }
        if ($("#QuantityPerInput").val().length == "") {
            RawMeterial = false;
            var newNamevalidate = document.getElementById('QuantityPerInput');
            newNamevalidate.style.border = '2px solid red';
        }
        else {
            var newNamevalidate = document.getElementById('QuantityPerInput');
            newNamevalidate.style.border = '';
        }
        //if ($("#YieldNotes").val().length == "") {
        //    RawMeterial = false;
        //    var newNamevalidate = document.getElementById('YieldNotes');
        //    newNamevalidate.style.border = '2px solid red';
        // }
        //else {
        //    var newNamevalidate = document.getElementById('YieldNotes');
        //    newNamevalidate.style.border = '';
        //}
         if (RawMeterial == false) {
            //alert("Field(s) cannot be left blank.");
        }
        return RawMeterial;
        //return true;
    },
    ValidateBOM: () => {
        var Message = "";
        var Bom = true;

        if ($("#BOMPartNo").val().length == "") {
            Bom = false;
            var newNamevalidate = document.getElementById('BOMPartNo');
            newNamevalidate.style.border = '2px solid red';
        }
        else {
            var newNamevalidate = document.getElementById('BOMPartNo');
            newNamevalidate.style.border = '';
        }
        if ($("#BOMPartDesc").val().length == "") {
            Bom = false;
            var newNamevalidate = document.getElementById('BOMPartDesc');
            newNamevalidate.style.border = '2px solid red';
        }
        else {
            var newNamevalidate = document.getElementById('BOMPartDesc');
            newNamevalidate.style.border = '';
        }
        if ($("#Quantity").val().length == "" || $("#Quantity").val() == "0") {
            Bom = false;
            var newNamevalidate = document.getElementById('Quantity');
            newNamevalidate.style.border = '2px solid red';
        }
        else {
            var newNamevalidate = document.getElementById('Quantity');
            newNamevalidate.style.border = '';
        }
        
        //if (Bom == false) {
        //    alert("Field(s) cannot be left blank.");
        //}
        return Bom;
        //return true;
    }
};
function DecodeManufPartId() {
    var partid = $("#PartId").val();
    $.ajax({
        type: "POST",
        url: "/masters/DecodePartId",
        data: { partId: partid },
        success: function (decodepartid) {
            $("#PartId").val(decodepartid);
            var closeatag = document.getElementById("closeatag");
            if (decodepartid != 0) {
                $("#headingN").text("Edit");
                $("#createfep").hide();
                $("#statusDiv").show();
                $("#statusLbl").show();
                $("#popuphistorybtn").show();
                $("#historybtn").show();
                //$("#ManufacturedPartType").prop("disabled", true);
                var parttype = $("#ManufacturedPartType").val();
                if (parttype == "2") {
                    $("#lblUOM").hide();
                    $("#FinsedMand").hide();
                    $("#DivUom").addClass("d-none");
                } else {
                    $("#lblUOM").show();
                    $("#FinsedMand").show();
                    $("#DivUom").removeClass("d-none");
                }
                closeatag.href = "/Masters/MasterDetails";
            } else {
                var parttype = $("#ManufacturedPartType").val();
                if (parttype == "2") {
                    $("#lblUOM").hide();
                    $("#FinsedMand").hide();
                    $("#DivUom").addClass("d-none");
                } else {
                    $("#lblUOM").show();
                    $("#FinsedMand").show();
                    $("#DivUom").removeClass("d-none");
                }
                $("#headingN").text("New");
                $("#createfep").show();
               /* $("#Status").val("Not Released");*/
                $("#statusDiv").show();
                $("#statusLbl").show();
                $("#popuphistorybtn").hide();
                $("#historybtn").hide();
                //$("#ManufacturedPartType").prop("disabled", false);
                closeatag.href = "/Masters/Index";
            }
        }
    });
}

//function viewFile(fileName) {
    
//    $('#fileModal').modal('show');

//}
function loadReasonDropDown() {
    var selElem = $('#DocReasonName');
    selElem.html('');
    api.getbulk("/DocumentManagement/GetAllRefReson").then((data) => {

        var rdiv_data = "<option value='" + 0 + "'>" + "--Select--" + "</option>";
        selElem.append(rdiv_data);
        for (i = 0; i < data.length; i++) {
            rdiv_data = "<option value='" + data[i].refDocReasonListId + "'>" + data[i].docReason + "</option>";
            selElem.append(rdiv_data);
        }
    });

}
function displayFileName() {
    var docid = parseInt($("#doclistidFile").val());
    if (docid != 0) {
        var doctypeid = parseInt($("#docTypeIdFile").val());
        api.get("/DocumentManagement/GetAllDocumentType").then((data) => {
            const fdoc = data.find(item => item.documentTypeId === doctypeid);
            if (fdoc.docuCategory == 2) {
                var confrimval = confirm("Do You Want Move the Exsisting File To Archive.");
                if (confrimval) {
                    var fileInput = document.getElementById('fileUploadInput');
                    var fileName = fileInput.files[0].name; // Get the uploaded file name
                    document.getElementById('fileNameDisplay').value = fileName; // Display the file name in the text input
                    var docid = parseInt($("#doclistidFile").val());
                    archive = 1;
                    $("#Resonbtn").click();
                } else {
                    var fileInput = document.getElementById("fileUploadInput");
                    fileInput.value = "";
                }
            } else {
                var fileInput = document.getElementById('fileUploadInput');
                var fileName = fileInput.files[0].name; // Get the uploaded file name
                document.getElementById('fileNameDisplay').value = fileName;
            }
        }).catch((error) => {
        });
    } else {
        var fileInput = document.getElementById('fileUploadInput');
        var fileName = fileInput.files[0].name; // Get the uploaded file name
        document.getElementById('fileNameDisplay').value = fileName; 
    }
}

function loadQntyInLoc() {
    var manufPartId = $("#PartId").val();
    var ManufacturedPartType = $("#ManufacturedPartType").val();
    api.getbulk("/workOrder/GetAllInv_Trans_Log").then((data) => {
        if (ManufacturedPartType == "2") {
            data = data.filter((workOrder) => workOrder.pO_No_Id === parseInt(24) || workOrder.pO_No_Id === parseInt(25));
        } else {
            data = data.filter((workOrder) => workOrder.output_Part_No === parseInt(manufPartId));
        }
        var tablebody = $("#StPopupGrid tbody");
        $(tablebody).html("");//empty tbody
        if (data.length === 0) {
            $('#StPopupGrid').hide();
        }
        for (i = 0; i < data.length; i++) {
            if (data[i].partNo && data[i].partNo.includes("/")) {
                const parts = data[i].partNo.split("/");
                data[i].partNo = parts[0].trim();       // "RM101"
                data[i].partDesc = parts[1].trim();     // "RM101 Description"
            }
            $(tablebody).append(AppUtil.ProcessTemplateDataNew("StPopupGridRow", data[i], i));
        }
    }).catch((error) => {
        console.log(error);
    });
}
$(document).ready(function () {
    loadDocUploadList();
    $("#ManufacturedPartType").change(function () {
        loadDocUploadList();
    });
    $('#RefLogPopup').on('shown.bs.modal', function (event) {

        var relatedTarget = $(event.relatedTarget);
        var doclistid = relatedTarget.data("doclistid");
        var doctypename = relatedTarget.data("doctypename");
        var documenttypeid = relatedTarget.data("documenttypeid");
        var partnos = $("#PartNo").val();
        api.get("/DocumentManagement/GetAllDocumentType").then((data) => {
            const fdoc = data.find(item => item.documentTypeId === documenttypeid);
            if (fdoc.docuCategory == 2) {
                $("#SpanDocType").text(doctypename);
                $("#SpanDocPart").text(partnos);
                api.getbulk("/masters/GetRefDocLogOfDoclistId?doclistid=" + doclistid).then((data) => {
                    //data = data.filter(item => item.status == 1 || item.status==0);\
                    var tablebody = $("#RefLogGrid tbody");
                    $(tablebody).html("");//empty tbody
                    for (i = 0; i < data.length; i++) {
                        $(tablebody).append(AppUtil.ProcessTemplateDataNew("RefLogGridRow", data[i], i));
                    }
                }).catch((error) => {
                    console.log(error);
                });
            } else {
                $("#RefLogPopup").modal("hide");
            }
        }).catch((error) => {
        });
    });
    var currentStatus = $("#Status").val();

    var $statusPopup = $("#statusPopup");
    var $statusResasonopup = $("#statusResasonopup");
    /*$statusPopup.empty();*/ // clear old options
  /*  $('#StPopupGrid').hide();*/
  /*  $statusPopup.append('<option value="">Select</option>');*/

    //if (currentStatus === "Not Released") {
    //    // only Released should be shown
    //    $statusPopup.append('<option value="Released">Released</option>');
    //    $statusResasonopup.val("Regular Release");
    //}
    //else if (currentStatus === "Released") {
    //    $statusPopup.append('<option value="Hold">Hold</option>');
    //    $statusPopup.append('<option value="Obsolete">Obsolete</option>');
    //}
    //else if (currentStatus === "Hold") {
    //    $statusPopup.append('<option value="Released">Released</option>');
    //}
    //else if (currentStatus === "Obsolete") {
    //    // No further transitions, optionally disable
    //    $statusPopup.append('<option disabled>No further status</option>');
    //    $statusPopup.prop("disabled", true);
    //} else {
    //    // fallback → show all
    //    $statusPopup.append('<option>Not Released</option>');
    //    $statusPopup.append('<option>Released</option>');
    //    $statusPopup.append('<option>Hold</option>');
    //    $statusPopup.append('<option>Obsolete</option>');
    //}
    $("#statusPopup").change(function () {
        var selval = $(this).val();
        var manufPartId = $("#PartId").val();
        var partsold = $("#checkboxFinalPart").prop("checked");
        if (selval === "Released") {
            $('#StPopupGrid').hide();
            $("#BtnstatusSave").prop("disabled", false);
            $("#statusResasonopup").val("Regular Release");
        } else if (selval === "Hold" && partsold) {
            $("#BtnstatusSave").prop("disabled", false);
            $('#preloaderblurred').show();
            $('#StPopupGrid').hide();
            api.getbulk("/WorkOrder/AllProductionWo").then((data) => {
                const workOrdersWithStatus1 = data.filter((workOrder) => workOrder.partId === parseInt(manufPartId) && workOrder.active !== 2);
                $('#preloaderblurred').hide();
                if (workOrdersWithStatus1.length > 0) {
                    $("#stReasonPop").text(workOrdersWithStatus1[0].woNumber + " for this Part is in Progress. This will be on Hold");
                } else {
                    $("#stReasonPop").text("Part Number Selection for Production Planning will be disabled");
                }
            }).catch((error) => {
                $('#preloaderblurred').hide();
            });
        } else if (selval === "Hold") {
            $('#StPopupGrid').hide();
            $("#BtnstatusSave").prop("disabled", false);
            $("#stReasonPop").text("Part Number Selection for Production Planning will be disabled");
        } else if (selval === "Obsolete" && partsold) {
            $('#StPopupGrid').show();
            $('#preloaderblurred').show();
            api.getbulk("/WorkOrder/AllProductionWo").then((data) => {
                const workOrdersWithStatus1 = data.filter((workOrder) => workOrder.partId === parseInt(manufPartId) && workOrder.active !== 2);
                $('#preloaderblurred').hide();
                if (workOrdersWithStatus1.length > 0) {
                    $("#stReasonPop").text( workOrdersWithStatus1[0].woNumber + " for this Part is in Progress. Shortclose WO before making Obsolete");
                    $("#BtnstatusSave").prop("disabled", true);
                } else {
                    $("#stReasonPop").text("");
                    $("#BtnstatusSave").prop("disabled", false);
                }
                loadQntyInLoc();
            }).catch((error) => {
                $('#preloaderblurred').hide();
            });
        } else if (selval === "Obsolete" && !partsold) {
            var parttype = "-";
            $('#preloaderblurred').show();
            $('#StPopupGrid').show();
            api.getbulk("/Masters/CMPBomParents?partId=" + parseInt(manufPartId) + "&partType=" + parttype).then((data) => {
                $('#preloadersim').hide();
                if (data.length > 0) {
                    var partNos = data.map(x => x.partNo).join(", ");
                    var partNo = $("#PartNo").val();
                    $("#stReasonPop").text(partNo + " has to be Deleted from BOM : " + partNos + ". before making Obsolete");
                    //$("#stReasonPop").text("BOMs to be Deleted From: " + partNos + ". " + partNo+" has to be Deleted from BOM before making Obsolete");
                    $("#BtnstatusSave").prop("disabled", true);
                } else {
                    $("#stReasonPop").text("");
                    $("#BtnstatusSave").prop("disabled", false);
                }
                loadQntyInLoc();
                $('#preloaderblurred').hide();
            }).catch((error) => {
                $('#preloaderblurred').hide();
            });
        }
    });
    $('#ChangeListPopup').on('hidden.bs.modal', function (event) {
        document.getElementById('status-info').style.filter = 'none';
    });
    $('#ChangeListPopup').on('shown.bs.modal', function (event) {
        var manufPartId = $("#PartId").val();
        document.getElementById('status-info').style.filter = 'blur(5px)';
        api.getbulk("/masters/PartStatusLog?partId=" + parseInt(manufPartId)).then((data) => {
            var tablebody = $("#ChangeGrid tbody");
            $(tablebody).html("");//empty tbody
            for (i = 0; i < data.length; i++) {
                $(tablebody).append(AppUtil.ProcessTemplateDataNew("ChangeGridRow", data[i], i));
            }
        }).catch((error) => {
            console.log(error);
        })
    });

    $('#DataChangeHistroryPopup').on('hidden.bs.modal', function (event) {
        document.getElementById('Dchistrorybtn').style.filter = 'none';
    });

    $('#DataChangeHistroryPopup').on('shown.bs.modal', function (event) {
        var manufPartId = $("#PartId").val();
        document.getElementById('Dchistrorybtn').style.filter = 'blur(5px)';
        api.getbulk("/masters/ItemMasterDataChangeLog?partId=" + parseInt(manufPartId)).then((data) => {
            var tablebody = $("#DataChangeLogGrid tbody");
            $(tablebody).html("");//empty tbody
            for (i = 0; i < data.length; i++) {
                $(tablebody).append(AppUtil.ProcessTemplateDataNew("DataChangeLogGridRow", data[i], i));
            }

            

        }).catch((error) => {
            console.log(error);
        })
    });

    $('#RefDocReason').on('shown.bs.modal', function (event) {
        loadReasonDropDown();
    });

    $("#RefDocSave").on("click", function () {
        var PartIds = parseInt($("#PartId").val());
        var RefDocId = parseInt($("#RefDocId").val());
        var DocReasonName = parseInt($("#DocReasonName").val());
        var doclistidFile = parseInt($("#doclistidFile").val());
        var comments = $("#RefDoc").val();
        var today = new Date();
        var deletionDate = today.toISOString().split('T')[0];
        if (isNaN(DocReasonName) || DocReasonName === 0) {
            var newNamevalidate = document.getElementById('DocReasonName');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('DocReasonName');
            newNamevalidate.style.border = '';
        }

        var rowData = {
            refDocLogId: 0,
            partId: PartIds,
            docListId: doclistidFile,
            docReasonId: DocReasonName,
            comments: comments,
            uploadedOn: deletionDate,
            action: "Replacement"
        };
        $.ajax({
            type: "POST",
            url: '/Masters/PostRefDocLog',
            contentType: "application/json; charset=utf-8",
            headers: { 'Content-Type': 'application/json' },
            data: JSON.stringify(rowData),
            dataType: "json",
            success: function (result) {
                var DocReasonName = document.getElementById('DocReasonName');
                var RefDoc = document.getElementById('RefDoc');
                DocReasonName.style.border = '';
                RefDoc.style.border = '';
                $('#RefDocReason').modal('hide');
            }
        });

    });


    $('#doc-item').on('shown.bs.modal', function (event) {
        var relatedTarget = $(event.relatedTarget);
        var doctypeid = relatedTarget.data("doctypeid");
        var doctypename = relatedTarget.data("doctypename");
        var docdatareqdcust = relatedTarget.data("docdatareqdcust");
        var doccatid = relatedTarget.data("doccatid");
        var fileextnid = relatedTarget.data("fileextnid");
        var retperyear = relatedTarget.data("retperyear");
        var retpermon = relatedTarget.data("retpermon");
    });
    $('#fileModal').on('shown.bs.modal', function () {
        $(this).find('.modal-content').css({
            'width': '1000px',
            'height': '750px'
        });
        var file = "kier-in-sight-archives-BSPG-wXR7zM-unsplash.jpg";

        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/masters/ViewFile?fileName=' + file, true);
        xhr.responseType = 'arraybuffer';
        xhr.onload = function (e) {
            if (this.status == 200) {
                var blob = new Blob([this.response], { type: "image/jpeg" });

                const objectElement = document.getElementById('fileViewer');
                const url = URL.createObjectURL(blob);
                objectElement.src = url;
                //objectElement.width = '1000px';
                //objectElement.height = '1000px';
                //objectElement.type = 'text/plain';
                //var link = document.createElement('a');
                //link.href = window.URL.createObjectURL(blob);
                //link.download = "Report_" + new Date() + ".pdf";
                //link.click();
            }
        };
        xhr.send();
    }).on('hidden.bs.modal', function () {
       
    });
    DecodeManufPartId();
    if (!document.body) {
        return setTimeout(jquery.ready,1);
    };
    // Initialize select2
    $("#CompanyId").select2();
    // Read selected option
    //loadCustomers("CompanyId");
    //$("#CompanyId").trigger("change");

    $("#TabMPMain").on('click',function (event) {
        if ($('.nav-tabs .active').text().trim().indexOf("Basic") >= 0) {
            event.preventDefault();
            return;
        }
        else {
            $('.nav-pills a[href="#tab-1"]').tab('show');
            CURRENT_TAB = "TabMPMain";
            const selectedValue = $("#ManufacturedPartType").val();
            if (selectedValue === "1") {
                $("#TabHeadBOM").hide();
                $("#TabHeadMakefrom").show();
            } else {
                $("#TabHeadBOM").show();
                $("#TabHeadMakefrom").hide();
            }
            if (modelObj.Edit) {
                //do nothing 
            }
            else {
                //document.getElementById("ManufPartForm").reset();
                ////Reset hidden fields
                //$("#CompanyName").val("");
                //$("#PartId").val("0");
                //$("#ManufacturedPartNoDetailId").val("0");
                //ManufPartFormUtil.ClearMainTab();
                //$("#CompanyId").val("").trigger('change');
            }
        }

    });
    $("#TabHeadMakefrom").on('click',function (event) {
       /* debugger;
        var relatedTarget = $(event.relatedTarget);
        var makefromid = relatedTarget.data("makefromid");
        api.get("/masters/getmakefrom?Id=" + makefromid).then((data) => {
            ownRM = data;
            var tablebody = $("#tbl-MakeFromRM tbody");
            $(tablebody).html("");//empty tbody
            for (i = 0; i < data.length; i++) {
                $(tablebody).append(AppUtil.ProcessTemplateDataNew("MakeFromRMTemplate", data[i], i));
            }
        });*/ 

        //  //////debugger;
        if (!ManufPartFormUtil.ValidateManufPartDetails(1)) {
        }
        else {
            if ($("#ManufacturedPartNoDetailId").val() == "0") {
                alert("Save info to proceed further.");
                event.preventDefault();
                return;
            }
            CURRENT_TAB = "TabHeadMakefrom";
            $('.nav-pills a[href="#tab-2"]').tab('show');
            document.getElementById("MPRawMaterial").reset();

            $("#CompanyName").val($("#CompanyId option:selected").text());

            var coName = $("#CompanyName").val();
            var partDesc = $("#PartDescription").val();
            var partNo = $("#PartNo").val();
            var FinishedWeight = $("#FinishedWeight").val();
            
            $('#lblCompanyName').text(coName);
          //  $("#InputPartNo").val(partNo);
            $("#DelManufPartId").val($("#ManufacturedPartNoDetailId").val());
            $("#EditManufPartId").val($("#ManufacturedPartNoDetailId").val());
            var manufPartId = $("#ManufacturedPartNoDetailId").val();
            $("#ManufPartId").val($("#ManufacturedPartNoDetailId").val());
            $("#lblPartNumber").text(partNo);
            $("#lblInpPartNumber").text(partNo);
            $("#lblFinPartNumber").text(partNo);
            $("#FnshWeightSpan").text(FinishedWeight);
        //    $("#MFDescription").val(partDesc);
            $("#lblPartDescription").text(partDesc);
            $("#lblInpPartDesc").text(partDesc);
            $("#lblFinPartDesc").text(partDesc);

            $("#lblEInpPartNumber").text(partNo);
            $("#lblEInpPartDesc").text(partDesc);
            $("#lblEFinPartNumber").text(partNo);
            $("#lblEFinPartDesc").text(partDesc);
            $("#EFnshWeightSpan").text(FinishedWeight);
            var tablebody = $("#tbl-MakeFromRM tbody");
            tablebody.html("");
            makeFroms = new Array();
            if (modelObj.Edit)
            {
                reloadMakeFroms(manufPartId);
            }
        }
    });

    $("#TabHeadBOM").on('click',function (event) {

        if (!ManufPartFormUtil.ValidateManufPartDetails(1)) {
        }
        else {
            if ($("#ManufacturedPartNoDetailId").val() == "0") {
                alert("Save info to proceed further.");
                event.preventDefault();
                return;
            }
            CURRENT_TAB = "TabHeadBOM";
            $('.nav-pills a[href="#tab-3"]').tab('show');
            document.getElementById("MPBOM").reset();
            $("#CompanyName").val($("#CompanyId option:selected").text());
            var coName = $("#CompanyName").val();
            var partDesc = $("#PartDescription").val();
            var partNo = $("#PartNo").val();
            var partId = $("#PartId").val();
            $('#lblBOMCompanyName').text(coName);
            //$("#BOMPartNo").val(partNo);
            $("#DelBOMManufPartId").val($("#ManufacturedPartNoDetailId").val());
            $("#EditBOMManufPartId").val($("#ManufacturedPartNoDetailId").val());
            $("#BOMManufPartId").val($("#ManufacturedPartNoDetailId").val());
            $("#lblBOMPartNumber").text(partNo);
            var manufPartId = $("#ManufacturedPartNoDetailId").val();
            //$("#BOMPartDesc").val(partDesc);
            $("#lblBOMPartDescription").text(partDesc);
            var tablebody = $("#tbl-BOM tbody");
            tablebody.html("");
            boms = new Array();
            if (modelObj.Edit) {
                reloadBOMs(manufPartId);
            }
        }
    });

    $('#rm-select').on('show.bs.modal', function (event) {
        //debugger;
        ownRM = {};
        loadBaseRMs("OBaseRawMaterialId");
        loadRMTypes("ORawMaterialTypeId");
        loadSuppliers("OSupplierId");
        ownRM = "";
        //   $("OPartNo").val($("#InputPartNo").val());
        //  $("OPartDescription").val($("#MFDescription").val());
        //OPartNo
        //OPartDescription
        api.get("/masters/ownrms").then((data) => {
            //console.log(data);
            ownRM = data;
            var tablebody = $("#OwnRMTable tbody");
            $(tablebody).html("");//empty tbody
            for (i = 0; i < data.length; i++) {
                $(tablebody).append(AppUtil.ProcessTemplateDataNew("OwnRMSelectionTemplate", data[i],i));
            }

        }).catch((error) => {

        });

    });

    $('#rm-select-cust').on('show.bs.modal', function (event) {
        custRM = {};
        loadBaseRMs("CBaseRawMaterialId");
        loadRMTypes("CRawMaterialTypeId");
        let spansupplier = document.getElementById("RMSupplier");
        spansupplier.innerText = $("#CompanyName").val();
        //   $("CPartNo").val($("#InputPartNo").val());
        //      $("CPartDescription").val($("#MFDescription").val());
        //CPartNo
        //CPartDescription
        var tablebody = $("#CustRMTable tbody");
        var coId = $("#CompanyId option:selected").val();
        $(tablebody).html("");//empty tbody
        api.get("/masters/supplierrms?supplierId=" + 1).then((data) => {
            custRM = data;
            for (i = 0; i < data.length; i++) {
                $(tablebody).append(AppUtil.ProcessTemplateDataNew("CustomerSuppliedRMTemplate", data[i],i));
            }

        }).catch((error) => {
        });
    });
    $("#EditScrapgenerated").on("input", function () {

        var inputwieght = parseFloat($("#EditInputWeight").val()) || 0;
        var ScrapGenerated = parseFloat($(this).val()) || 0;
        var FinishedWeight = parseFloat($("#FinishedWeight").val()) || 0;
        var QuantityPerInput = parseFloat($("#EditQuantityPerInput").val()) || 0;

        var maxAllowedScrap = inputwieght - (FinishedWeight * QuantityPerInput);
        if (maxAllowedScrap < 0) maxAllowedScrap = 0;
        if (ScrapGenerated > parseFloat(maxAllowedScrap.toFixed(3))) {
            $("#EditScrap-Error").text("Check Entered Scrap Weight");
        } else {
            $("#EditScrap-Error").text("");
        }
    });


    //rm-select
    $("#EditMakeFrom").secureClick(function (event) {
        ////debugger;

        var inputwieght = parseFloat($("#EditInputWeight").val());
        var ScrapGenerated = parseFloat($("#EditScrapgenerated").val());
        var FinishedWeight = parseFloat($("#FinishedWeight").val());
        var QuantityPerInput = parseFloat($("#EditQuantityPerInput").val());
        var maxAllowedScrap = inputwieght - (FinishedWeight * QuantityPerInput);
        if (maxAllowedScrap < 0) maxAllowedScrap = 0;
        if (ScrapGenerated > parseFloat(maxAllowedScrap.toFixed(3))) {
            $("#EditScrap-Error").text("Check Entered Scrap Weight");
            return false;
        } else {
            $("#EditScrap-Error").text("");
        }
        return EditMakeFrom(event);
    });

    $("#DelMakeFrom").click(function (event) {
        ////debugger;
        DeleteMakdeFrom(event);
    });

    $("#EditBOM").secureClick(function (event) {
        ////debugger;
        return EditBOM(event);
    });
    $("#AddBOM").secureClick(function (event) {
        ////debugger;
        return AddToBOM(event);
    });

    $("#DelBOM").click(function (event) {
        ////debugger;
        DeleteBOM(event);
       
    });

    $("#CancelDelMakeFrom").click(function (event) {
        ////debugger;
        document.getElementById("btnDelMakeFromClose").click();

    });

    $("#CancelDelBOM").click(function (event) {
        ////debugger;
        document.getElementById("btnDelBOMClose").click();

    });

    $('#dialog-DeleteBOM').on('show.bs.modal', function (event) {
        var relatedTarget = $(event.relatedTarget);
        var bomid = relatedTarget.data("bomid");
        api.get("/masters/getbom?Id=" + bomid).then((eData) => {
           /* for (var key in eData) {
                console.log(key);
                console.log(eData[key]);
            }*/
            //console.log("++++++++++++++++");
            key = "bomPartNo";
            $("#DelBOMPartNo").val(eData[key]);
            key = "bomPartDesc";
            $("#DelBOMPartDesc").val(eData[key]);
            key = "quantity";
            $("#DelQuantity").val(eData[key]);
            key = "mpbomId";
            $("#DelMPBOMId").val(eData[key]);
        }).catch((error) => {
        });
        //alert(bomid);
    });

    $('#dialog-DeleteMakeFrom').on('show.bs.modal', function (event) {
        var relatedTarget = $(event.relatedTarget);
        var makefromid = relatedTarget.data("makefromsid");
        api.get("/masters/getmakefrom?Id=" + makefromid).then((eData) => {
         /*   for (var key in eData) {
                console.log(key);
                console.log(eData[key]);
            }
            console.log("++++++++++++++++");*/
            key = "inputWeight";
            $("#DelInputWeight").val(eData[key]);
            key = "mfDescription";
            $("#DelMFDescription").val(eData[key]);
            key = "quantityPerInput";
            $("#DelQuantityPerInput").val(eData[key]);

            key = "yieldNotes";
            $("#DelYieldNotes").val(eData[key]);
            masterPartNo = eData[key];
            key = "preferedRawMaterial";
            $("#DelPreferedRawMaterial").val(eData[key]);
            key = "inputPartNo";
            $("#DelInputPartNo").val(eData[key]);

            key = "partMadeFrom";
            $("#DelPartMadeFrom").val(eData[key]);
            key = "scrapGenerated";
            $("#DelScrapgenerated").val(eData[key]);
            key = "mpMakeFromId";
            $("#DelMPMakeFromId").val(eData[key]);

            key = "mpPartId";
            $("#DelMPPartId").val(eData[key]);
            key = "manufPartId";
            $("#DelManufPartId").val(eData[key]);
            key = "mfDescription";
            $("#SMkPartNoD").text(eData[key]);

        }).catch((error) => {
        });
        //alert(makefromid);
    });

    $('#dialog-EditBOM').on('show.bs.modal', function (event) {
        var relatedTarget = $(event.relatedTarget);
        var bomid = relatedTarget.data("bomid");
        //bomPartNo
        //bomPartDesc
        //quantity
        api.get("/masters/getbom?Id=" + bomid).then((eData) => {
           /* for (var key in eData) {
                console.log(key);
                console.log(eData[key]);
            }
            console.log("++++++++++++++++");*/
            key = "bomPartNo";
            $("#EditBOMPartNo").val(eData[key]);
            key = "bomPartDesc";
            $("#EditBOMPartDesc").val(eData[key]);
            key = "quantity";
            $("#EditQuantity").val(eData[key]);
            key = "mpbomId";
            $("#EditMPBOMId").val(eData[key]);
            key = "bomPartId";
            $("#EditMPBOMPartId").val(eData[key]);

        }).catch((error) => {
        });
        //alert(bomid);
    });
    $('#dialog-EditMakeFrom').on('show.bs.modal', function (event) {
        var relatedTarget = $(event.relatedTarget);
        var makefromid = relatedTarget.data("makefromid");
        $("#EditScrap-Error").text("");
        api.get("/masters/getmakefrom?Id=" + makefromid).then((eData) => {
            //console.log(eData);
            key = "inputPartNo";
            $("#EditInputPartNo").val(eData[key]);

            key = "inputWeight";
            $("#EditInputWeight").val(eData[key]);

            key = "mfDescription";
            $("#EditMFDescription").val(eData[key]);
            key = "quantityPerInput";
            $("#EditQuantityPerInput").val(eData[key]);

            key = "yieldNotes";
            $("#EditYieldNotes").val(eData[key]);
            masterPartNo = eData[key];
            key = "preferedRawMaterial";
            $("#EditPreferedRawMaterial").val(eData[key]);
            var mpPartId = eData["mpPartId"];
            key = "mpPartMadeFrom";
            if (eData[key] === 1 || eData[key] === 2) {
                $("#EditMFPartType").val("Raw Material");
                api.get("/masters/GetRMPart?partId=" + mpPartId)
                    .then((rm) => {

                        var rmTypeId = rm.rawMaterialTypeId;

                        // Step 2: Use existing RMTypes API
                        $.ajax({
                            url: "/masters/RMTypes", // 🔁 replace controller
                            type: "GET",
                            success: function (data) {

                                // 🔹 Find matching RM Type
                                var selectedItem = data.find(x => x.rawMaterialTypeId == rmTypeId);

                                if (selectedItem) {

                                    if (selectedItem.multiplePartsMadeFrom1InputRM === "Y") {

                                        // ✅ Multiple allowed
                                        $("#EditInputWeight").prop('readonly', false);
                                        $("#EditQuantityPerInput").prop('readonly', true);
                                    } else {

                                        // ❌ Single only
                                        $("#EditInputWeight").prop('readonly', true);
                                        $("#EditQuantityPerInput").prop('readonly', false);
                                    }
                                }
                            },
                            error: function () {
                                console.error("Error fetching RM Types");
                            }
                        });
                    })
                    .catch((err) => {
                        console.error("RM Part fetch error:", err);
                    });
            } else {
                $("#EditMFPartType").val(eData["masterPartType"]);
                $("#EditQuantityPerInput").prop('readonly', false);
                $("#EditInputWeight").prop('readonly', true);
            }
            $("#EditPartMadeFrom").val(eData[key]);
            key = "scrapGenerated";
            $("#EditScrapgenerated").val(eData[key]);
            key = "mpMakeFromId";
            $("#EditMPMakeFromId").val(eData[key]);

            key = "mpPartId";
            $("#EditMPPartId").val(eData[key]);
            key = "manufPartId";
            $("#EditManufPartId").val(eData[key]);

            key = "preferedRawMaterial";
            doument.getElementById("EditPreferedRawMaterial").checked = false;
            if (eData[key] == 1) {
                doument.getElementById("EditPreferedRawMaterial").checked = true;
            }
            
        }).catch((error) => {
        });
     //   alert(makefromid);
    });
    $("#EditQuantityPerInput").on("keyup change", function () {
        var qty = parseFloat($(this).val()) || 0;

        if (qty <= 0) {
            $("#EditQtyError")
                .text("Quantity must be greater than 0")
                .show();
            $("#EditMakeFrom").prop("disabled", true);
        } else {
            $("#EditQtyError").hide();
        }
        validateInputWeightwhennoconditionwhenedit();
    });
    function validateInputWeightwhennoconditionwhenedit() {
        var inputWt = parseFloat($("#EditInputWeight").val()) || 0;
        var quantityperinput = parseFloat($("#EditQuantityPerInput").val()) || 0;
        var finishedWeight = parseFloat($("#EFnshWeightSpan").text()) || 0;
        var div = inputWt / quantityperinput;
        if (div < finishedWeight) {
            $("#EditCalcError").text("Input Wt has to be greater than or equal to Finished Wt ... Pl Check No of Qnty of Finished Parts per Input Part");
            $("#EditMakeFrom").prop("disabled", true);
            return false;
        } else {
            $("#EditCalcError").text("");
            $("#EditMakeFrom").prop("disabled", false);
            return true;
        }
    }
    $("#EditQuantityPerInput").on("input", function () {
        calculateScrapwhenedit();
    });
    function calculateScrapwhenedit() {
        // Get values (default to 0 if empty or invalid)
        var inputWeight = parseFloat($("#EditInputWeight").val()) || 0;
        var finishedWeight = parseFloat($("#EFnshWeightSpan").text()) || 0;
        var quantityPerInput = parseFloat($("#EditQuantityPerInput").val()) || 0;

        // Formula: Scrap = Input Weight - (Finished Weight * Qnty per Input)
        var scrapWeight = inputWeight - (finishedWeight * quantityPerInput);

        // Optional: Handle negative results if logic dictates scrap can't be negative
        if (scrapWeight < 0) scrapWeight = 0;

        // Update the ScrapGenerated field (fixed to 2 or 3 decimal places is usually safer)
        $("#EditScrapgenerated").val(scrapWeight.toFixed(3));

        if (quantityPerInput > 0 && scrapWeight >= 0 && finishedWeight > 0) {
            $("#EditScrap-Error").text("");
            // $("#EditMakeFrom").prop("disabled", false);
        }
        else {


            $("#EditScrap-Error").text("Please check input weight entered above or Quantity of Finished parts per input or Finished weight of the part");
            $("#EditMakeFrom").prop("disabled", true);
        }
    }
    $("#EditInputWeight").on("keyup change", function () {

        calculateScrapwhenedit();
        validateInputWeightwhenedit();
    });
    function validateInputWeightwhenedit() {
        var inputWt = parseFloat($("#EditInputWeight").val()) || 0;
        var finishedWeight = parseFloat($("#EFnshWeightSpan").text()) || 0;

        if (inputWt < finishedWeight) {
            $("#EditInputWeight-Error").text("Input weight cannot be less than finished weight");
            $("#EditMakeFrom").prop("disabled", true);

            return false;
        } else {
            $("#EditInputWeight-Error").text("");
            $("#EditMakeFrom").prop("disabled", false);

            return true;
        }
    }
    $("#checkboxFinalPart").change(function () {
        if ($("#checkboxFinalPart").prop("checked")) {
            $("#FinalPartNosoldtoCustomer").val('1');
        } else {
            $("#FinalPartNosoldtoCustomer").val('0');
        }
        checkboxFinalPart();
    });
    checkboxFinalPart();
    //TCheckBoc();
    $("#UomEdit").click(function (event) {
        var selectedValue = $("#UOMId").val();  // Get the value of the selected option
        var selectedText = $("#UOMId").find("option:selected").text();
        document.forms["frmAddUOM"]["Name"].value = selectedText;
        document.forms["frmAddUOM"]["UOMId"].value = selectedValue;

    });
    $('#uom').on('hidden.bs.modal', function (event) {
        $("#frmAddUOM")[0].reset();  // Clears all input fields
    });

    $('#doc-item').on('hidden.bs.modal', function (event) {
        var InfoComments = document.getElementById('InfoComments');
        InfoComments.style.border = '';
        var newNamevalidate = document.getElementById('fileNameDisplay');
        newNamevalidate.style.border = '';
        $("#doclistidFile").val(0);
        $("#fileNameDisplay").val('');
        $("#InfoComments").val('');
        $("#DocTypeName").val('');
        $("#FileExtnName").val('');
        $("#docTypeIdFile").val(0);
        var fileInput = document.getElementById("fileUploadInput");
        fileInput.value = "";

    });
    $('#doc-item').on('show.bs.modal', function (event) {
        var relatedTarget = $(event.relatedTarget);
        var filename = relatedTarget.data("filename");
        var doctypename = relatedTarget.data("doctypename");
        var comments = relatedTarget.data("comments");
        var doclistid = relatedTarget.data("doclistid");
        var documenttypeid = relatedTarget.data("documenttypeid");
        var upload = relatedTarget.data("upload");
        var fileextnname = relatedTarget.data("fileextnname");
        var deletiondate = relatedTarget.data("deletiondate");
        if (doclistid == 0 && upload == 1) {
            $("#doclistidFile").val(0);
            $("#fileNameDisplay").val('');
            $("#InfoComments").val(comments);
            $("#DocTypeName").val(doctypename);
            $("#FileExtnName").val(fileextnname);
            $("#docTypeIdFile").val(documenttypeid);
            var dateOnly = deletiondate.split('T')[0];

            // Set the value of the input field with the formatted date
            $("#deletiondate").val(dateOnly);
        } else if (doclistid > 0 && upload == 2) {
            $("#doclistidFile").val(doclistid);
            $("#fileNameDisplay").val(filename);
            $("#InfoComments").val(comments);
            $("#DocTypeName").val(doctypename);
            $("#FileExtnName").val(fileextnname);
            $("#docTypeIdFile").val(documenttypeid);
            var dateOnly = deletiondate.split('T')[0];

            // Set the value of the input field with the formatted date
            $("#deletiondate").val(dateOnly);
        }
        else {
            $("#DocTypeName").val("Others");
            $("#docTypeIdFile").val(3);
            $("#doclistidFile").val(0);
            $("#FileExtnName").val("Any Extn");
            var today = new Date();
            today.setDate(today.getDate() + 10);  
            var deletionDate = today.toISOString().split('T')[0];
            $("#deletiondate").val(deletionDate);

        }

    });

    document.getElementById("UploadFileSave").addEventListener("click", function (event) {
        event.preventDefault();  // Prevent the default form submission
        var partids = parseInt($("#PartId").val());
        if (partids <= 0) {
            alert("Please Save Basic Information.");
            return false;
        }
        var com = document.getElementById("InfoComments").value;
        if (com.trim() === "" || com.length === 1) {
            var newNamevalidate = document.getElementById('InfoComments');
            newNamevalidate.style.border = '2px solid red'; // Set border to red for invalid input
            return false; // Prevent form submission or further processing
        } else {
            var newNamevalidate = document.getElementById('InfoComments');
            newNamevalidate.style.border = ''; // Clear the border for valid input
        }
        // Create a FormData object to hold file and form data
        var formData = new FormData();

        // Add the file to the FormData object
        var fileInput = document.getElementById("fileUploadInput");
        var file = fileInput.files[0];
        var allowedExtensions = $("#FileExtnName").val().split(',').map(function (ext) {
            return ext.trim().toLowerCase(); // Create an array of allowed extensions (e.g., ['.pdf'])
        });
        if (file) {//!isNaN(file) || 
            var fileName = file.name;
            var fileExtension = '.' + fileName.split('.').pop().toLowerCase(); // Get the file extension and add a dot (e.g., '.pdf')

            // Validate that the file's extension is in the allowedExtensions array
            if (allowedExtensions.includes(fileExtension) || allowedExtensions.includes("any extn")) {
                formData.append("uploadedFile", file);
            } else {
                var newNamevalidate = document.getElementById('fileNameDisplay');
                newNamevalidate.style.border = '2px solid red';
                $("#fileNameDisplay").val("Invalid file type. Please upload a valid file."); // Show error message for invalid file type
                return false;
            }
        } else {
            var newNamevalidate = document.getElementById('fileNameDisplay');
            newNamevalidate.style.border = '2px solid red';
            return false;
        }

        // Add the other form inputs to the FormData object
        formData.append("DocumentTypeName", document.getElementById("DocTypeName").value);
        formData.append("FileExtnName", document.getElementById("FileExtnName").value);
        formData.append("FileName", document.getElementById("fileNameDisplay").value);
        formData.append("StorageLocation", "/Active");
        formData.append("Comments", document.getElementById("InfoComments").value);
        formData.append("DocListId", parseInt(document.getElementById("doclistidFile").value));
        formData.append("DocumentTypeId", parseInt(document.getElementById("docTypeIdFile").value));
        formData.append("PartId", parseInt(document.getElementById("PartId").value));
        formData.append("UploadUiId", parseInt(1));
        //var today = new Date();
        //today.setDate(today.getDate() + 10);  // Add 10 days to the current date

        //// Format the date as YYYY-MM-DD (you can modify this to your required format)
        //var deletionDate = today.toISOString().split('T')[0];

        // Append the DeletionDate to the FormData
        var deletionDateValue = document.getElementById("deletiondate").value;
        var deletionDate = new Date(deletionDateValue);

        var formattedDate = deletionDate.toISOString().split('T')[0];

        formData.append("DeletionDate", formattedDate);
        // Post the form data to the server
        if (archive == 0) {
            $.ajax({
                type: "POST",
                url: "/masters/PostDocList",
                data: formData,
                contentType: false,  // Important: Let the browser set the Content-Type header automatically
                processData: false,  // Important: Don't process the form data, let it be as FormData
                success: function (response) {
                    // Handle the success response here
                    //alert("File uploaded and data saved successfully!");
                    $("#doc-item").modal("hide");
                    loadDocUploadList();
                    archive = 0;
                },
                error: function (xhr, status, error) {
                    // Handle any errors here
                    console.error("An error occurred:", error);
                   alert("There was an error saving the file and data.");
                }
            });
        } else {
            $.ajax({
                type: "POST",
                url: "/masters/MoveFileToArchive",
                data: formData,
                contentType: false,  // Important: Let the browser set the Content-Type header automatically
                processData: false,  // Important: Don't process the form data, let it be as FormData
                success: function (response) {
                    // Handle the success response here
                    //alert("File uploaded and data saved successfully!");
                    $("#doc-item").modal("hide");
                    loadDocUploadList();
                    archive = 0;
                },
                error: function (xhr, status, error) {
                    // Handle any errors here
                    console.error("An error occurred:", error);
                    alert("There was an error saving the file and data.");
                }
            });
        }
    });

    $('#status-info').on('hidden.bs.modal', function (event) {
        var newNamevalidate = document.getElementById('statusResasonopup');
        newNamevalidate.style.border = '';
        var statusPopup = document.getElementById('statusPopup');
        statusPopup.style.border = '';
        $("#statusPopup").val('');
        $("#stReasonPop").text('');
        $("#BtnstatusSave").prop("disabled", false);
        $('#StPopupGrid').hide();
    });
    $('#status-info').on('show.bs.modal', function (event) {
        var currentStatus = $("#Status").val();
        var currentrReason = $("#StatusChangeReason").val();
        if (currentrReason == "Regular Release") {
            $("#statusResasonopup").val("");
        } else {
            $("#statusResasonopup").val(currentrReason);
        }
        $("#CurrentStatus").val(currentStatus);
    });
    $("#BtnstatusSave").click(function (event) {
        var streason = $("#statusResasonopup").val();
        var statusPopup = $("#statusPopup").val();
        if (statusPopup.length === 0) {
            var newNamevalidate = document.getElementById('statusPopup');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('statusPopup');
            newNamevalidate.style.border = '';
        }
        $("#StatusChangeReason").val(streason);
        $("#Status").val(statusPopup);
        if (statusPopup == "Inactive") {
            if (streason.length == 0) {
                var newNamevalidate = document.getElementById('statusResasonopup');
                newNamevalidate.style.border = '2px solid red';
                //return false;
            } else {
                var newNamevalidate = document.getElementById('statusResasonopup');
                newNamevalidate.style.border = '';
                $("#status-info").modal("hide");
            }
        } else {
            var ManufacturedPartType = $("#ManufacturedPartType").val();
            if (statusPopup == "Hold" && ManufacturedPartType == "2") {
                var manufPartId = $("#PartId").val();

                $('#preloaderblurred').show();
                api.getbulk("/WorkOrder/AllWorkOrders").then((data) => {
                    const woos = data.filter(
                        (workOrder) => workOrder.partId === parseInt(manufPartId) && workOrder.active !== 2
                    );
                    woos.forEach((wo) => {
                        wo.status = 8;
                        wo.comment = streason;
                        wo.buildToStock = 'N';
                        wo.for_Ref = 'N';
                        api.post("/workorder/WOpost", wo)
                            .then((res) => console.log("✅ Posted parent WO:", wo.woId))
                            .catch((error) => console.error("❌ Error posting parent WO:", wo.woId, error));
                        $('#preloaderblurred').hide();
                    });
                });
                $('#preloaderblurred').show();
                api.getbulk("/WorkOrder/AllProductionWo").then((data) => {
                    const workOrdersWithStatus1 = data.filter(
                        (workOrder) => workOrder.partId === parseInt(manufPartId) && workOrder.active !== 2
                    );

                    if (workOrdersWithStatus1.length > 0) {
                        // 🔹 Post parent WOs one by one
                        workOrdersWithStatus1.forEach((wo) => {
                            wo.status = 8;
                            wo.comment = streason;
                            wo.buildToStock = 'N';
                            wo.for_Ref = 'N';
                            api.post("/workorder/WoWaitlingpost", wo)
                                .then((res) => console.log("✅ Posted parent WO:", wo.woId))
                                .catch((error) => console.error("❌ Error posting parent WO:", wo.woId, error));
                        });

                        // 🔹 Now handle child WOs
                        var partId = $("#ManufacturedPartNoDetailId").val();
                        api.get("/masters/boms?partId=" + partId)
                            .then((rData) => {
                                var rdataids = rData.map((item) => item.bomPartId);
                                var childwo = data.filter(
                                    (workOrder) =>
                                        rdataids.includes(workOrder.partId) && workOrder.active !== 2
                                );

                                childwo.forEach((wo) => {
                                    wo.status = 8;
                                    wo.comment = streason;
                                    wo.buildToStock = 'N';
                                    wo.for_Ref = 'Y';
                                    api.post("/workorder/WoWaitlingpost", wo)
                                        .then((res) => console.log("✅ Posted child WO:", wo.woId))
                                        .catch((error) => console.error("❌ Error posting child WO:", wo.woId, error));
                                });
                            })
                            .catch((error) => {
                                console.error("Error fetching BOMs:", error);
                            });
                        $('#preloaderblurred').hide();
                    }
                }).catch((error) => {
                    console.error("Error fetching AllProductionWo:", error);
                });

            }
        }
        var formData = AppUtil.GetFormData("ManufPartForm");
        api.post("/Masters/ManufacturedPartNoDetail", formData).then((data) => {
            alert("Status changed successfully!");
           // window.location.reload();
            $("#status-info").modal("hide");
        }).catch((error) => {
            AppUtil.HandleError("ManufPartForm", error);
        });
    });
    $('#ApprovPopup').on('show.bs.modal', function (event) {
        var relatedTarget = $(event.relatedTarget);
        var docid = relatedTarget.data("docid");
        var uploadedon = relatedTarget.data("uploadedon");
        var uploadedby = relatedTarget.data("uploadedby");
        var doctype = relatedTarget.data("doctype");
        //var inputpartdesc = relatedTarget.data("inputpartdesc");
        var partNumber = $("#PartNo").val();
        var CompanyId = $("#CompanyId option:selected").text();
        var lblPartDescription = $("#PartDescription").val();
        //$("#SetPreferedMKId").val(makefromid);
        $("#ApprovdDocId").val(docid);
        $("#SpanAppDt").text(doctype);
        $("#SpanAppUpby").text(uploadedby);
        $("#SpanAppUpOn").text(uploadedon);
        $("#SpanAppPart").text(partNumber);
        $("#SpanAppDesc").text(lblPartDescription);
        $("#SpanAppComp").text(CompanyId);

    });
    $('#ApprovPopup').on('hidden.bs.modal', function (event) {
        $("#SpanAppPart").text('');
        $("#SpanAppDesc").text('');
        $("#SpanAppComp").text('');
        $("#NotChk").prop("checked", false);
        $("#ApprovdChk").prop("checked", false);
    });
    $("#NotChk").change(function () {
        if ($("#NotChk").prop("checked")) {
            $("#ApprovdChk").prop("checked", false);
        } else {
            $("#ApprovdChk").prop("checked", false);
            $("#NotChk").prop("checked", false);
        }
        //checkboxFinalPart();
    });
    $("#ApprovdChk").change(function () {
        if ($("#ApprovdChk").prop("checked")) {
            $("#NotChk").prop("checked", false);
        } else {
            $("#ApprovdChk").prop("checked", false);
            $("#NotChk").prop("checked", false);
        }
        //checkboxFinalPart();
    });
    //$("#ApprovSave").click(function (event) {
    //    var mkID = parseInt($("#ApprovdDocId").val());
    //    var prefred = 1;
    //    if ($("#ApprovdChk").prop("checked") == true) {
    //        prefred = 2;
    //    }
    //    if ($("#NotChk").prop("checked") == true) {
    //        prefred = 1;
    //    }
    //    var rowData = {
    //        docListId: mkID,
    //        appvStatus: prefred
    //    };
        
    //    api.post("/masters/DocApprov", rowData).then((data) => {
    //        loadDocUploadList();
    //        $("#ApprovPopup").modal("hide");
    //    }).catch((error) => {
             
    //    });
    //});
    $("#ApprovSave").click(function () {
        var mkID = parseInt($("#ApprovdDocId").val());
        var status = $("#ApprovdChk").prop("checked") ? 2 : 1;

        api.post("/masters/DocApprov", { docListId: mkID, appvStatus: status })
            .then(() => {
                loadDocUploadList();
                $("#ApprovPopup").modal("hide");
            })
            .catch(() => {
                alert("You are not authorized to approve this document, or the update failed.");
            });
    });
    $('#setPreferredPopUp').on('show.bs.modal', function (event) {
        var relatedTarget = $(event.relatedTarget);
        var makefromid = relatedTarget.data("makefromid");
        var inputpartdesc = relatedTarget.data("inputpartdesc");
        var partNumber = $("#lblPartNumber").text();
        var lblPartDescription = $("#lblPartDescription").text();
        $("#SetPreferedMKId").val(makefromid);
        $("#InputDesc").text(inputpartdesc);
        $("#MainPartSpan").text(partNumber);
        $("#MainDescSpan").text(lblPartDescription);

    });
    $('#setPreferredPopUp').on('hidden.bs.modal', function (event) {
        $("#SetPreferedMKId").val(0);
        $("#SetPreferedChkBox").prop("checked", false);
    });
    $("#btnSetPreferedSave").click(function (event) {
        var mkID = parseInt($("#SetPreferedMKId").val());
        var prefred = false;
        if ($("#SetPreferedChkBox").prop("checked") == true) {
            prefred = true;
        }
        var rowData = {
            mpMakeFromId: mkID,
            preferedRawMaterial: prefred
        };
        api.post("/masters/MPPreferredMK", rowData).then((data) => {
            var partId = data.manufPartId;
            reloadMakeFroms(partId);
            event.preventDefault();
            //$("#TabHeadMakefrom").click();
            document.getElementById("btnPreferredInputClose").click();
        }).catch((error) => {
            AppUtil.HandleError("FormEditMakeFrom", error);
        });
    });
    //$("#inputpartCloseBtn").click(function (event) {
    //    var modalElement = document.getElementById("inputpart");
    //    var modal = bootstrap.Modal.getInstance(modalElement);
    //    modal.hide();
    //});
//    document.addEventListener("DOMContentLoaded", function () {
//    var myModal = new bootstrap.Modal(document.getElementById('inputpart'));
//    document.getElementById("inputpartCloseBtn").addEventListener("click", function () {
//        myModal.hide();
//    });
//});
    //$('.modal-child').on('show.bs.modal', function () {
    //    var modalParent = $(this).attr('data-modal-parent');
    //    $(modalParent).css('opacity', 0);
    //});

    //$('.modal-child').on('hidden.bs.modal', function () {
    //    var modalParent = $(this).attr('data-modal-parent');
    //    $(modalParent).css('opacity', 1);
    //});
    $.fn.modal.Constructor.prototype._enforceFocus = function () { };

    $("#AddInputPart").click(function (event) {
        const selectedValue = document.getElementById('MPPartMadeFrom').value;
        //event.preventDefault();
        if (selectedValue === '0') { // value 1
            var newNamevalidate = document.getElementById('MPPartMadeFrom');
            newNamevalidate.style.border = '2px solid red';
            return false;
        }
            var newNamevalidate = document.getElementById('MPPartMadeFrom');
            newNamevalidate.style.border = '';
            //var myModal = new bootstrap.Modal(document.getElementById('inputpart'));
            //myModal.show();
            $("#inputpart").modal("show");
            $("#MPMKMadefrom").val(newNamevalidate.value);
    });
    const selectElement = document.querySelector('select[name="MPPartMadeFrom"]');
    selectElement.addEventListener('change', handleRadioClick);
    //debugger;
    var manufacturedPartType = modelObj.manufacturedPartType;
    $("#TabHeadBalloon").hide();
   // console.log(manufacturedPartType);
    if (manufacturedPartType == 1) {
        $("#TabHeadMakefrom").show();
        $("#TabHeadBOM").hide();
    }
    else {
        $("#TabHeadMakefrom").hide();
        $("#TabHeadBOM").show();
    }

    $("#CompanyId").on('change',function () {
        setCo();
    });

    
    //$("#btnAddMPMakeFrom").hide();
    // Document is ready
    $('#ManufacturedPartType').change(function () {
        var ShowMessage = "Please Save The Detail(s) or All The Data Will Erase";
       // $("#ManufacturedPartType").val(this.value);

        if (ManufPartFormUtil.ValidateMainTabForRadio()) {
           // alert("calling clearMainTab...")
            ManufPartFormUtil.ConfirmDialog(this.value, ShowMessage)
        }
        else {
            if (this.value == 1) {
                $("#MasterPartType").val("0");
                MPBOMUtil.ClearBOMTab();
                    $("#TabHeadBOM").hide();
                    $("#TabHeadMakefrom").show();
                 //   $('.nav-pills a[href="#tab-2"]').tab('show');
                }
            else if (this.value == 2) {
                $("#MasterPartType").val("1");
                MPRawMaterialUtil.ClearMakefromTab();
                    $("#TabHeadMakefrom").hide();
                    $("#TabHeadBOM").show();
                   // $('.nav-pills a[href="#tab-3"]').tab('show');
                }
        }
    });

    $("#CompanyNamebak").change(function () {
        if ($("#ManufacturedPartType").val() == 1) {
            $('#lblCompanyName').text($(this).val());
        }
        else {
            $('#lblBOMCompanyName').text($(this).val());
        }
    });
    $("#PartNumberbak").change(function () {
        if ($("#ManufacturedPartType").val() == 1) {
            $("#InputPartNo").val($(this).val());
            $("#lblPartNumber").text($(this).val());
        }
        else {
            $("#BOMPartNo").val($(this).val());
            $("#lblBOMPartNumber").text($(this).val());
        }
    });

   
    //document.getElementById('addUomPopup').addEventListener('click', function () {
    //    var myModal = new bootstrap.Modal(document.getElementById('dialog-AddUOM'));
    //    myModal.show();
    //});

    $("#PartDescriptionbak").change(function () {
        if ($("#ManufacturedPartType").val() == 1) {
            $("#MFDescription").val($(this).val());
            $("#lblPartDescription").text($(this).val());
        }
        else {
            $("#BOMPartDesc").val($(this).val());
            $("#lblBOMPartDescription").text($(this).val());
        }
    });

    /*if ($("#ManufacturedPartNoDetailId").val() != "0") {
        return true;
    }*/
   
    $("#Status").change(function () {
        if ($(this).val() === "Inactive") {
            $("#StatusChangeReason").attr("required", "required");
            $("#StatusChangeReason").attr("data-val-required", "StatusChangeReason is required when Status is Inactive.");
        } else {
            $("#StatusChangeReason").removeAttr("required");
            $("#StatusChangeReason").removeAttr("data-val-required");
        }
    });
   

    $("#btnManufPartDetailSubmit").click(function (event) {
        event.preventDefault();
        let $btn = $(this);

        // ⛔ Prevent double click
        if ($btn.prop("disabled")) return;

        // Disable button immediately
        $btn.prop("disabled", true);
        if (!modelObj.Edit) {
            //alert($("#ManufacturedPartNoDetailId").val());
            if ($("#ManufacturedPartNoDetailId").val() != "0") {
                $btn.prop("disabled", false);
                event.preventDefault();
                alert("Already saved...");
                return;
            }
        }
        var RevNo = $("#RevNo").val();
        if (RevNo.length == 0) {
            $("#RevNo").val("0");
        }
        var parttype = $("#ManufacturedPartType").val();
        if (parttype == "2") {
            $("#FinishedWeight").val("0");
        }
        if (ManufPartFormUtil.ValidateManufPartDetails(2)) {
            if ($("#ManufPartForm").valid()) {
                //////debugger;
                var formData = AppUtil.GetFormData("ManufPartForm");
                api.post("/Masters/ManufacturedPartNoDetail", formData).then((data) => {
                    ManufPartFormUtil.UpdateFormIDs(data);
                }).catch((error) => {
                    AppUtil.HandleError("ManufPartForm", error);
                }).finally(() => {
                    // Re-enable button after API completes
                    $btn.prop("disabled", false);
                });
            } else {
                $btn.prop("disabled", false);
            }
        } else {
            $btn.prop("disabled", false);
        }
    });

    $("#AddDeptClose").click(function (event) {
        //window.location.reload();
        $("#MFDescription").val('');
        $("#MFPartType").val('');
        $("#inputpart").modal("hide");
        $("#Scrap-Error").text("");
        $("#InputWeight").removeAttr("title");
        $("#QuantityPerInput").val('');
        $("#ScrapGenerated").val('');
        $("#InputWeight").val('');
    });
    $('#inputpart').on('hidden.bs.modal', function (event) {
        document.getElementById('dialog-company').style.filter = 'none';
        $("#MFDescription").val('');
        $("#MFPartType").val('');
        $("#MPPartId").val(0);
        $("#InputWeight").val('');
        $("#Scrap-Error").text("");
    });
    $("#QuantityPerInput").on("input", function () {
        calculateScrap();
    });
    $("#InputWeight").on("change", function () {
        calculateScrap();
    });
    $("#ScrapGenerated").on("input", function () {

        var inputwieght = parseFloat($("#InputWeight").val()) || 0;
        var ScrapGenerated = parseFloat($(this).val()) || 0;
        var FinishedWeight = parseFloat($("#FinishedWeight").val()) || 0;
        var QuantityPerInput = parseFloat($("#QuantityPerInput").val()) || 0;

        var maxAllowedScrap = inputwieght - (FinishedWeight * QuantityPerInput);
        if (maxAllowedScrap < 0) maxAllowedScrap = 0;
        if (ScrapGenerated > parseFloat(maxAllowedScrap.toFixed(3))) {
            $("#Scrap-Error").text("Check Entered Scrap Weight");
        } else {
            $("#Scrap-Error").text("");
        }
    });

    $("#btnAddMPMakeFrom").click(function (event) {
        if (ManufPartFormUtil.ValidateMPMakeFrom()) {
            if ($("#MPRawMaterial").valid()) {

                var keyval = AppUtil.GetFormDataNew("MPRawMaterial");
                var formData = AppUtil.GetFormData("MPRawMaterial");
                var tablebody = $("#tbl-MakeFromRM tbody");
                var inputwieght = parseFloat($("#InputWeight").val());
                var ScrapGenerated = parseFloat($("#ScrapGenerated").val());
                var FinishedWeight = parseFloat($("#FinishedWeight").val());
                var QuantityPerInput = parseFloat($("#QuantityPerInput").val());
                var maxAllowedScrap = inputwieght - (FinishedWeight * QuantityPerInput);
                if (maxAllowedScrap < 0) maxAllowedScrap = 0;
                if (ScrapGenerated > parseFloat(maxAllowedScrap.toFixed(3))) {
                    $("#Scrap-Error").text("Check Entered Scrap Weight");
                    return false;
                } else {
                    $("#Scrap-Error").text("");
                }
                api.post("/masters/mpmakefrom", formData).then((data) => {
                    //   //debugger;
                    data['deleted'] = false;
                    var manufPartId = $("#ManufacturedPartNoDetailId").val();
                    makeFroms = new Array();
                    reloadMakeFroms(manufPartId);
                    //makeFroms.push(data);
                    //MPRawMaterialUtil.UpdateFormIDs(data);
                    //$(tablebody).append(AppUtil.ProcessTemplateData("MakeFrom-template", data));
                    //MPRawMaterialUtil.UpdateMakeFromTableNew(keyval);
                    var coName = $("#CompanyName").val();
                    var partDesc = $("#MFDescription").val();
                    var partNo = $("#InputPartNo").val();
                    var manufPartId = $("#ManufPartId").val();
                    var mpPartId = $("#MPPartId").val();
                    MPRawMaterialUtil.ClearMakefromTab();
                    //document.getElementById("MPRawMaterial").reset();
                    $("#InputPartNo").val(partNo);
                    $("#MFDescription").val(partDesc);
                    $("#lblPartDescription").text(partDesc);
                    $("#ManufPartId").val(manufPartId);
                    $("#MPPartId").val(mpPartId);
                    //window.location.reload();
                    $("#AddDeptClose").click();
                    $("#Scrap-Error").text("");
                }).catch((error) => {
                    AppUtil.HandleError("MPRawMaterial", error);
                });
            }
        }
    });
    $("#btnAddRawMeterial").click(function (event) {
            if ($("#PartNumber").val() != "") {
                $("#InputWeight").val(null);
                $("#Scrapgenerated").val("");
                $("#QuantityperInput").val("");
                $("#YieldNotes").val("");
                $('#PreferedRawMaterial').prop('checked', false);
            }    
    });

    $("#AddBOMBACK").click(function (event) {
        if (ManufPartFormUtil.ValidateBOM()) {
            if ($("#ManufPartForm").valid()) {
                var formData = AppUtil.GetFormData("ManufPartForm");
                ManufPartFormUtil.UpdateMPMakeFromTable(formData);
            }
            event.preventDefault();
        }
    });
    return;
});

$("#OSupplierId").on("keyup", function () {
    var value = $(this).val().toLowerCase();
    $("#OwnRMTable tbody tr").filter(function () {
        $(this).toggle($(this.children[1]).text().toLowerCase().indexOf(value) > -1)
    });
});

$("#OSupplierPartNo").on("keyup", function () {
    var value = $(this).val().toLowerCase();
    $("#OwnRMTable tbody tr").filter(function () {
        $(this).toggle($(this.children[2]).text().toLowerCase().indexOf(value) > -1)
    });
});

$("#ORawMaterialMadeSubType").change(function () {
    debugger;
    var value = parseFloat($("#ORawMaterialMadeSubType option:selected").val());
    if (value == 0) {
        $("#OwnRMTable tbody tr").show();
    } else {
        $("#OwnRMTable tbody tr").filter(function () {
            $(this).toggle($(this.children[5]).text().toLowerCase().indexOf(value) > -1)
        });
    }
});

$("#ORawMaterialTypeId").on("keyup", function () {
    var value = $(this).val().toLowerCase();
    $("#OwnRMTable tbody tr").filter(function () {
        $(this).toggle($(this.children[6]).text().toLowerCase().indexOf(value) > -1)
    });
});

$("#OBaseRawMaterialId").on("keyup", function () {
    var value = $(this).val().toLowerCase();
    $("#OwnRMTable tbody tr").filter(function () {
        $(this).toggle($(this.children[7]).text().toLowerCase().indexOf(value) > -1)
    });
});

$("#CRawMaterialMadeSubType").change(function () {
    debugger;
    var value = parseFloat($("#CRawMaterialMadeSubType option:selected").val());
    if (value == 0) {
        $("#CustRMTable tbody tr").show();
    } else {
        $("#CustRMTable tbody tr").filter(function () {
            $(this).toggle($(this.children[5]).text().toLowerCase().indexOf(value) > -1)
        });
    }
});

$("#CRawMaterialTypeId").on("keyup", function () {
    var value = $(this).val().toLowerCase();
    $("#CustRMTable tbody tr").filter(function () {
        $(this).toggle($(this.children[6]).text().toLowerCase().indexOf(value) > -1)
    });
});

$("#CBaseRawMaterialId").on("keyup", function () {
    var value = $(this).val().toLowerCase();
    $("#CustRMTable tbody tr").filter(function () {
        $(this).toggle($(this.children[7]).text().toLowerCase().indexOf(value) > -1)
    });
});

function copyBOFData() {
    var data = bofParts;
    var radiochkd = $('input[name=radiopartsbof]:checked');
    var selval = radiochkd.val();
    //alert("selVal "+selval);
    let i = 0;
    var fndObj = false;
    for (i = 0; i < data.length; i++) {
        //console.log("************");
        if (i == selval) {
            //console.log(i);
            //console.log(data[i]);
            $('#BOMPartId').val(data[i]['partId']);
            $('#BOMPartNo').val(data[i]['partNo']);
            $('#BOMPartDesc').val(data[i]['description']);
            fndObj = true;
            break;
        }
    }
    document.getElementById("btn-close-ExistingPartsBOF").click();
}


function AddToBOM(event) {
    if (ManufPartFormUtil.ValidateBOM()) {
        if ($("#MPBOM").valid()) {
            //////debugger;
            var keyval = AppUtil.GetFormDataNew("MPBOM");
            var formData = AppUtil.GetFormData("MPBOM");
            var tablebody = $("#tbl-BOM tbody");
            var templateElement = $("#BOM-template").html();
            return api.post("/masters/mpbom", formData).then((data) => {
                ////debugger;
                data['deleted'] = false;
                boms.push(data);
                MPBOMUtil.UpdateFormIDs(data);
                //MPBOMUtil.UpdateBOMTableNew(keyval);
                $(tablebody).append(AppUtil.ProcessTemplateData("BOM-template", data));
                MPBOMUtil.ClearBOMTab();
                //$("#BOMManufPartId").val($("#ManufacturedPartNoDetailId").val());
                //document.getElementById("MPBOM").reset();
              //  ManufPartFormUtil.ClearBOMTabAfterAddBOM();
                //                ManufPartFormUtil.UpdateMPMakeFromTable(data.inputPartNo, data.mpMakeFromId);
                event.preventDefault();
            }).catch((error) => {
                AppUtil.HandleError("MPBOM", error);
            });
        }
    }
}
//document.addEventListener("DOMContentLoaded", function () {
//    // Check if the FinalPartNosoldtoCustomer hidden field has a value of "true"
//    var isFinalPartChecked = document.getElementById("FinalPartNosoldtoCustomer").value === "true";
//    document.getElementById("checkboxFinalPart").checked = isFinalPartChecked;
//});
function checkboxFinalPart() {
    var getv = $("#FinalPartNosoldtoCustomer").val();
    if ($("#checkboxFinalPart").prop("checked") || getv == "1") {
        $("#checkboxFinalPart").prop("checked", true);
        $("#FinalPartNosoldtoCustomer").val('1');
        $("#ReorderFields").show(); // Hide the price div if checkbox is checked
        $("#priceDiv").show(); // Hide the price div if checkbox is checked
    } else {
        $("#FinalPartNosoldtoCustomer").val('0');
        $("#ReorderFields").hide(); // Show the price div if checkbox is unchecked
        $("#priceDiv").hide(); // Show the price div if checkbox is unchecked
    }

}

function EditMakeFrom(event) {
    var formData = AppUtil.GetFormData("FormEditMakeFrom");
    var partId = $("#EditManufPartId").val();
    return api.post("/masters/mpmakefrom", formData).then((data) => {
        //debugger;
        //var partId = data['manufPartId'];
        //reloadMakeFroms(partId);
        //modifyMakeFromListForEdit(data);
        reloadMakeFroms(partId);
        event.preventDefault();
        document.getElementById("btnEditMakeFromClose").click();
    }).catch((error) => {
        AppUtil.HandleError("FormEditMakeFrom", error);
    });
}
function DeleteMakdeFrom(event) {
    var formData = AppUtil.GetFormData("FormDelMakeFrom");
    var partId = $("#DelManufPartId").val();
    
    //debugger;
    api.post("/masters/remmakefrom", formData).then((data) => {
        //modifyMakeFromListForDel(data);
        reloadMakeFroms(partId);
        document.getElementById("btnDelMakeFromClose").click();
        if (data != null && typeof data === 'string') {
            alert(data);
        }
        if (dataWritten && ownRMSelected) {
            disableOtherCustRadios();
        }
        else {
            enableOtherCustRadios();
        }
        event.preventDefault();
    }).catch((error) => {
        AppUtil.HandleError("FormEditBOM", error);
    });
}

function EditBOM(event){
    var formData = AppUtil.GetFormData("FormEditBOM");
    var partId = $("#EditBOMManufPartId").val();
    return api.post("/masters/mpbom", formData).then((data) => {
        //var partNo = data['bomPartNo'];
        //console.log("====1")
        //console.log(data);
        //console.log("====2")
        //modifyBOMListForEdit(data);
        reloadBOMs(partId);
        event.preventDefault();
        document.getElementById("btnEditBOMClose").click();
    }).catch((error) => {
        AppUtil.HandleError("FormEditBOM", error);
    });
}

function DeleteBOM(event){
    var formData = AppUtil.GetFormData("FormDeleteBOM");
    var partId = $("#DelBOMManufPartId").val();
    api.post("/masters/rembom", formData).then((data) => {
        //console.log("====3")
        //console.log(data);
        //console.log("====4")
        //modifyBOMListForDel(data);
        if (data != null && typeof data === 'string') {
            alert(data);
        }
        reloadBOMs(partId);
        event.preventDefault();
        document.getElementById("btnDelBOMClose").click();
    }).catch((error) => {
        AppUtil.HandleError("FormEditBOM", error);
    });
}

function reloadMakeFroms(partId) {
    var tablebody = $("#tbl-MakeFromRM tbody");
    tablebody.html("");
    let rData = {};
    let i = 0;
    dataWritten = false;
    api.get("/masters/mpmakefromlist?partId=" + partId).then((rData) => {
        for (i = 0; i < rData.length; i++) {
            let rowData = rData[i];
            rowData.checked = rowData.preferedRawMaterial ? 'checked' : '';
            $(tablebody).append(AppUtil.ProcessTemplateData("MakeFrom-template", rData[i]));
            //let rowTemplate = $('#MakeFrom-template').html()
            //    .replace('{checked}', isChecked);

            dataWritten = true;
        }
    }).catch((error) => {
    });
    /*for (i = 0; i < makeFroms.length; i++) {
        if (makeFroms[i]['deleted']) {
            continue;
        }
        console.log(makeFroms[i]);
        dataWritten = true;
        $(tablebody).append(AppUtil.ProcessTemplateData("MakeFrom-template", makeFroms[i]));
    }*/
}

function reloadBOMs(partId) {
    var tablebody = $("#tbl-BOM tbody");
    tablebody.html("");
    let rData = {};
    let i = 0;
    api.get("/masters/boms?partId=" + partId).then((rData) => {
        for (i = 0; i < rData.length; i++) {
            $(tablebody).append(AppUtil.ProcessTemplateData("BOM-template", rData[i]));
        }
    }).catch((error) => {
    });
    /*for (i = 0; i < boms.length; i++) {
        if (boms[i]['deleted']) {
            continue;
        }
        console.log(boms[i]);
        $(tablebody).append(AppUtil.ProcessTemplateData("BOM-template", boms[i]));
    }*/
}
let modOpN = "";
function modifyMakeFromListForEdit(newData) {
    modOpN = "Edit";
    modifyMakeFromList(newData);
}
function modifyMakeFromListForDel(newData) {
    modOpN = "Delete";
    modifyMakeFromList(newData);
}
function modifyMakeFromList(newData) {
    let foundObj = false;
    let i = 0;
    let newObj = {};
    let idxToDel = -1;
    for (i = 0; i < makeFroms.length; i++) {
        if (newData['mpMakeFromId'] == makeFroms[i]['mpMakeFromId']) {
            idxToDel = i;
            foundObj = true;
            break;
        }
    }
    if (foundObj) {
        if (idxToDel > -1) {
            makeFroms.splice(idxToDel, 1);
            //console.log("Spliced one element " + idxToDel)
        }
        if (modOpN == "Edit") {
            newObj = JSON.parse(JSON.stringify(newData));
            newObj['deleted'] = false;
            //console.log("Adding new Obj makefroms..");
            //console.log(newObj);
            makeFroms.push(newObj);
        }
    }
}

function modifyBOMListForEdit(newData) {
    modOpN = "Edit";
    modifyBOMList(newData);
}
function modifyBOMListForDel(newData) {
    modOpN = "Delete";
    modifyBOMList(newData);
}
function modifyBOMList(newData) {
    let foundObj = false;
    let i = 0;
    let newObj = {};
    let idxToDel = -1;
    for (i = 0; i < boms.length; i++) {
        if (newData['mpbomId'] == boms[i]['mpbomId']) {
            idxToDel = i;
            foundObj = true;
            break;
        }
    }
    if (foundObj) {
        if (idxToDel > -1) {
            boms.splice(idxToDel, 1);
            //console.log("Spliced one element " + idxToDel)
        }
        if (modOpN == "Edit") {
            newObj = JSON.parse(JSON.stringify(newData));
            newObj['deleted'] = false;
            //console.log("Adding new Obj..");
            //console.log(newObj);
            boms.push(newObj);
        }
    }
}

function AddAnotherRM() {
   
}

//const box = document.getElementById('box');

function handleRadioClick() {
    const searchbtn = $("#searchbtn");
    searchbtn.empty();

    const selectedValue = document.getElementById('MPPartMadeFrom').value;

    if (selectedValue === '1') { // value 1
        var templateElement = $("#csrmsearch").html();
        searchbtn.append(templateElement);
    }
    if (selectedValue === '2') { // value 2
        var templateElement = $("#owrmsearch").html();
        searchbtn.append(templateElement);
    }
    if (selectedValue === '3') { // value 3
        var templateElement = $("#otmpsearch").html();
        searchbtn.append(templateElement);
    }
}

function downloadNLoadExistingParts() {
    var ManufPartType = $("#ManufacturedPartType").val();
    var coName = $('#CompanyName').val();
    var coId = $("#CompanyId option:selected").val();

    $('#epco').val("");
    $('#eppn').val("");
    $('#eppd').val("");

    epco = "";
    eppn = "";
    eppd = "";
    existingpartdata = "";

    api.get("/masters/GetCombinedManufacturedParts?ManufPartType=" + ManufPartType + "&CompanyName=" + coId).then((data) => {
        existingpartdata = data;
        loadExistingParts(existingpartdata)//,"child");
        //console.log(existingpartdata);
    }).catch((error) => {
        //console.log(error);
    });

}

function loadExistingParts(data) {
    var compSelect = $('#tbl-existingparts tbody');
    if (compSelect) {
        compSelect.empty();
        var strVal = $("#CompanyName").val();
        $('#epco').val(strVal);
    }
    var coId = $("#CompanyId option:selected").val();


    for (i = 0; i < data.length; i++) {
        var chld = "Child";
        if (data[i].manufacturedPartType == "2") //{ 
            chld = "Assembly";
        if (data[i].masterPartType == "BOF") //{
            chld = "BOF";
        //    if(soption == "child")
        //      continue;
        //}
        //else
        //{
        //  if (soption == "assembly")
        //    continue;
        //}*
        if (epco.length > 0) {
            if (!(data[i].companyId.startsWith(coId))) {
                continue;
            }
        }
        if (eppn.length > 0) {
            if (!(data[i].partNo.startsWith(eppn))) {
                continue;
            }
        }
        if (eppd.length > 0) {
            if (!(data[i].partDescription.startsWith(eppd))) {
                continue;
            }
        }
        var partNo = $("#lblInpPartNumber").text();
        if (data[i].partNo== partNo)
        { continue; }
        //todo:soption is a search string
        var val = "<tr><td><input type='radio' name='caselect' value='" + i + "'></td>" +
            "<td>" + data[i].partNo + "</td>" +
            "<td>" + data[i].partDescription + "</td>" +
            "<td>" + chld + "</td>" +
            "<td style='visibility:collapse'>" + data[i].manufacturedPartNoDetailId + "</td>";
        compSelect.append(val);
    }

}

function disableOtherCustRadios() {
    document.getElementById("otmp").disabled = true;
    document.getElementById("csrm").disabled = true;
}
function enableOtherCustRadios() {
    document.getElementById("otmp").disabled = false;
    document.getElementById("csrm").disabled = false;
}

function calculateScrap() {
    // Get values (default to 0 if empty or invalid)
    var inputWeight = parseFloat($("#InputWeight").val()) || 0;
    var finishedWeight = parseFloat($("#FinishedWeight").val()) || 0;
    var quantityPerInput = parseFloat($("#QuantityPerInput").val()) || 0;

    // Formula: Scrap = Input Weight - (Finished Weight * Qnty per Input)
    var scrapWeight = inputWeight - (finishedWeight * quantityPerInput);

    // Optional: Handle negative results if logic dictates scrap can't be negative
     if (scrapWeight < 0) scrapWeight = 0; 

    // Update the ScrapGenerated field (fixed to 2 or 3 decimal places is usually safer)
    $("#ScrapGenerated").val(scrapWeight.toFixed(3));

    if (quantityPerInput > 0 && scrapWeight >= 0 && finishedWeight>0) {
        $("#Scrap-Error").text("");
       // $("#btnAddMPMakeFrom").prop("disabled", false);
    }
    else {
      

        $("#Scrap-Error").text("Please check input weight entered above or Quantity of Finished parts per input or Finished weight of the part");
        $("#btnAddMPMakeFrom").prop("disabled", true);
    }
}

function copyCustData() {
    var data = custRM;
    var radiochkd = $('input[name=CSRM]:checked');
    var selval = radiochkd.val();
    var finishedWeight = parseFloat($("#EFnshWeightSpan").text()) || 0;
    $('#InputPartNo').val(data[selval].partNo);
    $('#MFDescription').val(data[selval].partNo+" / "+data[selval].partDescription);
    $('#MPPartId').val(data[selval].partId);
    $('#MFPartType').val("Raw Material");
    if (data[selval].multiplePartsMadeFrom1InputRM == 'N') {
        $("#InputWeight").val(data[selval].rawMaterialWeight);
        $("#InputWeight").prop('readonly', true);
        $("#QuantityPerInput").prop('readonly', false);
        $("#InputWeight").removeAttr("title");
        $("#QuantityPerInput").val(1);
        calculateScrap();
        validateInputWeightwhennocondition();
    } else {
        $("#InputWeight").val(finishedWeight);
        $("#InputWeight").prop('readonly', false);
        $("#InputWeight").attr("title",
            "Input weight should include cutting losses and end bit losses when multiple finished parts are made from one input part");
        $("#QuantityPerInput").prop('readonly', true);
        originalRMWeight = parseFloat(data[selval].rawMaterialWeight) || 0;
        calculateQuantityPerInput();
        calculateScrap();
        validateInputWeight();
    }
    document.getElementById("btn-close-CustRM").click();
    ownRMSelected = false;
}
function copyOwnData() {
    var data = ownRM;
    var radiochkd = $('input[name=OSRM]:checked');
    var selval = radiochkd.val();
    var finishedWeight = parseFloat($("#EFnshWeightSpan").text()) || 0;
    $('#InputPartNo').val(data[selval].partNo);
    $('#MFDescription').val(data[selval].partNo +" / "+data[selval].partDescription);
    $('#MPPartId').val(data[selval].partId);
    $('#MFPartType').val("Raw Material");
    if (data[selval].multiplePartsMadeFrom1InputRM == 'N') {
        $("#InputWeight").val(data[selval].rawMaterialWeight);
        $("#QuantityPerInput").val(1);
        $("#InputWeight").removeAttr("title");
        $("#InputWeight").prop('readonly', true);
        $("#QuantityPerInput").prop('readonly', false);
        calculateScrap();
        validateInputWeightwhennocondition();
        
    } else {
        $("#InputWeight").val(finishedWeight);
        $("#InputWeight").prop('readonly', false);
        $("#QuantityPerInput").prop('readonly', true);
        $("#InputWeight").attr("title",
            "Input weight should include cutting losses and end bit losses when multiple finished parts are made from one input part");
        originalRMWeight = parseFloat(data[selval].rawMaterialWeight) || 0;
        calculateQuantityPerInput();
        calculateScrap();
        validateInputWeight();
    }
    document.getElementById("btn-close-RMSelect").click();
    ownRMSelected = true;
}
var originalRMWeight = 0;
$("#QuantityPerInput").on("keyup change", function () {
    var qty = parseFloat($(this).val()) || 0;

    if (qty <= 0) {
        $("#QtyError")
            .text("Quantity must be greater than 0")
            .show();
        $("#btnAddMPMakeFrom").prop("disabled", true);
    } else {
        $("#QtyError").hide();
    }
    validateInputWeightwhennocondition();
});
function calculateQuantityPerInput() {
    var inputWeight = parseFloat($("#InputWeight").val()) || 0;
    var rmWeight = originalRMWeight || 0;

    // If any invalid
    if (inputWeight <= 0 || rmWeight <= 0) {
        $("#QuantityPerInput").val(0);

        $("#QtyError")
            .text("Please Check Input Weight Entered above or RM Weight")
            .show();

        return;
    }

    var qty = rmWeight / inputWeight;

    qty = Math.floor(qty);

    $("#QuantityPerInput").val(qty);

    // Final validation
    if (qty <= 0) {
        $("#QtyError")
            .text("Please Check Input Weight Entered above or RM Weight")
            .show();
        $("#btnAddMPMakeFrom").prop("disabled", true);
    } else {
        $("#QtyError").hide();
        $("#btnAddMPMakeFrom").prop("disabled", false);
    }
}
$("#InputWeight").on("input", function () {
    validateInputWeight();
});
$("#QuantityPerInput").on("keyup change", function () {
 
});
$("#InputWeight").on("keyup change", function () {
    calculateQuantityPerInput();
    calculateScrap();
    validateInputWeight();
});
function validateInputWeight() {
    var inputWt = parseFloat($("#InputWeight").val()) || 0;
    var finishedWeight = parseFloat($("#EFnshWeightSpan").text()) || 0;

    if (inputWt < finishedWeight) {
        $("#InputWeight-Error").text("Input weight cannot be less than finished weight");
        $("#btnAddMPMakeFrom").prop("disabled", true);
        console.log("SETTING ERROR");
        return false;
    } else {
        $("#InputWeight-Error").text("");
        $("#btnAddMPMakeFrom").prop("disabled", false);
        console.log("CLEARING ERROR");
        return true;
    }
}
function validateInputWeightwhennocondition() {
    var inputWt = parseFloat($("#InputWeight").val()) || 0;
    var quantityperinput = parseFloat($("#QuantityPerInput").val()) || 0;
    var finishedWeight = parseFloat($("#EFnshWeightSpan").text()) || 0;
    var div = inputWt / quantityperinput;
    if (div < finishedWeight) {
        $("#CalcError").text("Input Wt has to be greater than or equal to Finished Wt ... Pl Check No of Qnty of Finished Parts per Input Part");
        $("#btnAddMPMakeFrom").prop("disabled", true);
        return false;
    } else {
        $("#CalcError").text("");
        $("#btnAddMPMakeFrom").prop("disabled", false);
        return true;
    }
}
function copyData() {

    if (existingpartdata.length == 0) {
        alert("Please load parts again...");
        return;
    }
    else {
        //alert("calling copyData");
    }
    var data = existingpartdata;
    var radiochkd = $('input[name=caselect]:checked');
    var selval = radiochkd.val();
    if (CURRENT_TAB == "TabMPMain") {
        $('#PartId').val("0");
        $('#PartNo').val("");
        $('#ManufacturedPartNoDetailId').val("0");
        $('#RevNo').val(data[selval].revNo);
        $('#PartDescription').val(data[selval].partDescription);
        $('#StatusChangeReason').val(data[selval].statusChangeReason);
        $('#FinishedWeight').val(data[selval].finishedWeight);
        $('#RevDate').val(data[selval].revDate);
    }
    else if (CURRENT_TAB == "TabHeadMakefrom") {
        $('#InputPartNo').val(data[selval].partNo);
        $('#MPPartId').val(data[selval].partId);
        $('#MFDescription').val(data[selval].partNo+" / "+data[selval].partDescription);
        $('#MFPartType').val(data[selval].masterPartType);
        $('#InputWeight').val(data[selval].finishedWeight ?? 0);
        $("#QuantityPerInput").prop('readonly', false);
        $("#InputWeight").prop('readonly', true);
        $("#QuantityPerInput").val(1);
        calculateScrap();
       // $('#FnshWeightSpan').text(data[selval].finishedWeight ?? 0);
    }
    else {
        $('#BOMPartNo').val(data[selval].partNo);
        $('#MPPartId').val(data[selval].partId);
        $('#BOMPartDesc').val(data[selval].partDescription);
    }
    document.getElementById("btn-close-ExistingParts").click();
    ownRMSelected = false;
}

function doChldAssyRadioJob() {
    //var radiochkd = $('input[name=grchldassy]:checked');
    //var selval = radiochkd.val();
    loadExistingParts(existingpartdata)//, selval);
}

$(document).on('click', '#btnAddUOMClose', function () {
    var dlgComp = $("#dialog-AddUOM");
    document.getElementById("frmAddUOM").reset();
    dlgComp.dialog('close');
});

$(document).on('click', '#btnEditUOMClose', function () {
    var dlgComp = $("#dialog-EditUOM");
    document.getElementById("frmEditUOM").reset();
    dlgComp.dialog('close');
});


$(document).on('click', '#SaveUOM', function () {
    var valid = $("#frmAddUOM").valid();
    var name = $("#Name").val();
    if (name.length == 0) {
        var newNamevalidate = document.getElementById('Name');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('Name');
        newNamevalidate.style.border = '';
    }
    var formData = AppUtil.GetFormData("frmAddUOM");
    if (valid) {

        api.getbulk("/masters/CheckUOM?uomName=" + name).then((data) => {
            if (!data) {
                api.post("/masters/adduom", formData).then((data) => {
                    var newopt = {
                        id: data.uomId,
                        text: data.name
                    };
                    var newOption = new Option(newopt.text, newopt.id, true, true);
                    $('#UOMId').append(newOption).trigger('change');
                    //  $('#UOMId').val(newCo);
                    //loadUOMs("UOMId");
                    document.getElementById("btn_adduom_close").click();
                }).catch((error) => {
                });
            } else {
                var newNamevalidate = document.getElementById('Name');
                newNamevalidate.style.border = '2px solid red';
            }
        }).catch((error) => {
        });
    }
});

$(document).on('click', '#btnEditUOMSubmit', function () {
    var valid = $("#frmEditUOM").valid();
    if (valid) {
        alert("Todo: Edit UOM...");
    }
});


function setUOMId() {
    var strVal = $("#UOMs").children(":selected").attr("id");
    if (strVal == null || strVal == "")
        strVal = "1";
    $('#UOMId').val(strVal);
    //alert(strVal + " UOMId");
}

function setCo() {
    //  var strVal = $("#CompanyId").text();
    $("#CompanyName").val($("#CompanyId option:selected").text());
    let strVal = $("#CompanyName").val();
    //     alert("Setting val" + strVal);
    if (strVal != "") {
        $('#createfep').prop('disabled', false);
    }
    else {
        $('#createfep').prop('disabled', true);
    }
    /*if ($("#ManufacturedPartType").val() == 1) {
        $('#lblCompanyName').text($(this).val());
    }
    else {
        $('#lblBOMCompanyName').text($(this).val());
    }*/
}

function DeleteDocList(element) {
    var relatedTarget = $(element);
    var doclistid = relatedTarget.data("doclistid");
    if (doclistid != 0) {
        var confrimval = confirm("Do You Want This Document.");
        if (confrimval) {
            api.get("/masters/DeleteDocListAndFile?doclistid=" + doclistid).then((data) => {
                //console.log(data);
                loadDocUploadList();
            }).catch((error) => {
                //console.log(error);
            });
        }
    } else {
        alert("This Document Type Do Not Have Document.");
    }
}
function viewFile(element) {
    var relatedTarget = $(element);
    var file = relatedTarget.data("filename");
    var doctypename = relatedTarget.data("doctypename");
    var customername = $("#CompanyId option:selected").text();
    var partno = $("#PartNo").val();
    var partdesc = $("#PartDescription").val();
    var routingname = relatedTarget.data("routingname");
    var oprno = relatedTarget.data("oprno");
    var retdate = relatedTarget.data("retdate");
    if (file == null || file =="") {
        $('#viewDoc').modal('hide');
        return false;
    }
    if (doctypename == "Other") {
        $('#viewDoc').modal('hide');
        return false;
    } else {
        $('#viewDoc').modal('show');
        $("#DocTypenameText").text(doctypename);
        $("#PartNoText").text(partno);
        $("#PartDescText").text(partdesc);
        $("#CustomerText").text(customername);
        $("#RetentionDateText").text(retdate);
        $("#RoutingNameText").text(routingname);
        $("#OprNoText").text(oprno);


        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/masters/ViewFile?fileName=' + file, true);
        xhr.responseType = 'arraybuffer';
        xhr.onload = function (e) {
            if (this.status == 200) {
                var blob = new Blob([this.response], { type: "application/pdf" });

                const objectElement = document.getElementById('fileViewer');
                const url = URL.createObjectURL(blob);
                objectElement.src = url;
                //objectElement.width = '1000px';
                //objectElement.height = '1000px';
                //objectElement.type = 'text/plain';
                //var link = document.createElement('a');
                //link.href = window.URL.createObjectURL(blob);
                //link.download = "Report_" + new Date() + ".pdf";
                //link.click();
            }
        };
        xhr.send();
    }
}

function downloadFile(element) {
    var relatedTarget = $(element);
    var file = relatedTarget.data("filename");

    var xhr = new XMLHttpRequest();
    xhr.open('GET', '/masters/ViewFile?fileName=' + file, true);
    xhr.responseType = 'arraybuffer';
    xhr.onload = function (e) {
        if (this.status == 200) {
            var blob = new Blob([this.response], { type: "application/pdf" });

            //const objectElement = document.getElementById('fileViewer');
            //const url = URL.createObjectURL(blob);
            //objectElement.src = url;
            //objectElement.width = '1000px';
            //objectElement.height = '1000px';
            //objectElement.type = 'text/plain';
            var link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);
            link.download = file;
            link.click();
        }
    };
    xhr.send();
}
function loadDocUploadList() {

    var content = parseInt($("#ManufacturedPartType").val());
    var partid = $("#PartId").val();
    if (isNaN(partid)) {
        $.ajax({
            type: "POST",
            url: "/masters/DecodePartId",
            data: { partId: partid },
            success: function (decodepartid) {
                $("#PartId").val(decodepartid);

                var pid = decodepartid;

                api.getbulk("/masters/BOFDoclist?contentid=" + content + "&partid=" + pid).then((data) => {
                    //data = data.filter(item => item.status == 1 || item.status==0);
                    var tablebody = $("#ManufPartDocgrid tbody");
                    $(tablebody).html("");//empty tbody
                    //console.log(data);
                    for (i = 0; i < data.length; i++) {
                        let rowHtml = $(`
        <tr>
            <td>${data[i].documentTypeName || ''}</td>
            <td>${data[i].mandatory || ''}</td>
            <td>${data[i].comments || ''}</td>
            <td>{docStatus}</td> <!-- Placeholder to be replaced -->
            <td>${data[i].uploadedBy || ''}</td>
            <td>${data[i].updatedOnStr || ''}</td>
            <td>${data[i].approvedByStr || ''}</td>
            <td>${data[i].approvedOnStr || ''}</td>
            <td>
                <a href="javascript:void(0);" 
                   data-filename="${data[i].fileName || ''}"   
                   data-doctypename="${data[i].documentTypeName || ''}"
                   data-customername="${data[i].customerName || ''}" 
                   data-partno="${data[i].partNo || ''}" 
                   data-partdesc="${data[i].partDesc || ''}" 
                   data-routingname="${data[i].routingName || ''}" 
                   data-retdate="${data[i].retDate || ''}" 
                   data-oprno="${data[i].oprNo || ''}"
                   onclick="viewFile(this)">
                    <i class="fas fa-eye btn btn-sm"></i>
                </a>
            </td>
            <td>
                <a href="javascript:void(0);" 
                   data-filename="${data[i].fileName || ''}"
  data-doctypename="${data[i].documentTypeName || ''}" 
                   data-customername="${data[i].customerName || ''}" 
                   data-partno="${data[i].partNo || ''}" 
                   data-partdesc="${data[i].partDesc || ''}" 
                   data-routingname="${data[i].routingName || ''}" 
                   data-retdate="${data[i].retDate || ''}" 
                   data-oprno="${data[i].oprNo || ''}"
                   onclick="downloadFile(this)">
                    <i class="fas fa-download btn btn-sm"></i>
                </a>
            </td>
            <td>
                <div class="dropdown float-center">
                    <a href="#" class="dropdown-toggle arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                        <i class="mdi mdi-dots-vertical"></i>
                    </a>
                    <div class="dropdown-menu dropdown-menu-end">
                        <a href="javascript:void(0);" class="dropdown-item upload-link"
data-bs-toggle="modal"
                           data-bs-target="#doc-item"
                           data-filename="${data[i].fileName || ''}" 
                           data-doctypename="${data[i].documentTypeName || ''}" 
                           data-comments="${data[i].comments || ''}" 
                           data-fileextnname="${data[i].fileExtnName || ''}" 
                           data-documenttypeid="${data[i].documentTypeId || ''}" 
                           data-upload="1" 
                           data-deletiondate="${data[i].deletionDate || ''}" 
                           data-doclistid="${data[i].docListId || ''}" 
                           data-retdate="${data[i].retDate || ''}">Upload</a>
                        <a href="javascript:void(0);" class="dropdown-item edit-link"
 data-bs-toggle="modal"
                           data-bs-target="#doc-item"
                           data-filename="${data[i].fileName || ''}" 
                           data-doctypename="${data[i].documentTypeName || ''}" 
                           data-comments="${data[i].comments || ''}" 
                           data-fileextnname="${data[i].fileExtnName || ''}" 
                           data-documenttypeid="${data[i].documentTypeId || ''}" 
                           data-upload="2" 
                           data-deletiondate="${data[i].deletionDate || ''}" 
                           data-doclistid="${data[i].docListId || ''}" 
                           data-retdate="${data[i].retDate || ''}">Edit</a>
                        <a href="javascript:void(0);" class="dropdown-item delete-link" data-doclistid="${data[i].docListId || ''}"
                           onclick="DeleteDocList(this)">Delete</a>
                        <a href="javascript:void(0);" class="dropdown-item view-log-link"
data-bs-toggle="modal"
                           data-bs-target="#RefLogPopup"
                           data-doctypename="${data[i].documentTypeName || ''}" 
                           data-documenttypeid="${data[i].documentTypeId || ''}" 
                           data-doclistid="${data[i].docListId || ''}">View Log</a>
                    </div>
                </div>
            </td>
        </tr>
    `);

                        if (data[i].docCat === 1) {

                            if (data[i].canApprove === true) {
                             
                                // Only users with PermissionId 5 can open the approval popup
                                const approveTag = $(`
            <a href="javascript:void(0);"
               class="dropdown-item open-approve-modal"
               data-bs-toggle="modal"
               data-bs-target="#ApprovPopup"
               data-docid="${data[i].docListId}"
               data-doctype="${data[i].documentTypeName}"
               data-uploadedby="${data[i].uploadedBy}"
               data-uploadedon="${data[i].updatedOnStr}">
                ${data[i].docStatus || ''}
            </a>`);

                                rowHtml.find('td').eq(3).html(approveTag);

                            } else {
                                // Everyone else sees the status as plain text
                                rowHtml.find('td').eq(3).text(data[i].docStatus || '');
                            }

                        } else {
                            rowHtml.find('td').eq(3).html('');
                        }

                        if (data[i].docListId === 0) {
                            rowHtml.find('.edit-link').remove(); // Remove Edit link
                            rowHtml.find('.delete-link').remove(); // Remove Delete link
                        }

                        if (data[i].docListId !== 0) {
                            rowHtml.find('.upload-link').remove(); // Remove Upload link
                        }

                        if (data[i].mandatory === 'Y') {
                            rowHtml.find('.delete-link').remove(); // Remove Delete link for mandatory items
                        }

                        // Append the processed row to the table body
                        $(tablebody).append(rowHtml);
                    }

                }).catch((error) => {
                    console.log(error);
                });
            }
        });
    } else {
        api.getbulk("/masters/BOFDoclist?contentid=" + content + "&partid=" + partid).then((data) => {
            //data = data.filter(item => item.status == 1 || item.status == 0);
            var tablebody = $("#ManufPartDocgrid tbody");
            $(tablebody).html("");//empty tbody
            //console.log(data);
            for (i = 0; i < data.length; i++) {
                let rowHtml = $(`
        <tr>
            <td>${data[i].documentTypeName || ''}</td>
            <td>${data[i].mandatory || ''}</td>
            <td>${data[i].comments || ''}</td>
            <td>{docStatus}</td> <!-- Placeholder to be replaced -->
            <td>${data[i].uploadedBy || ''}</td>
            <td>${data[i].updatedOnStr || ''}</td>
            <td>${data[i].approvedByStr || ''}</td>
            <td>${data[i].approvedOnStr || ''}</td>
            <td>
                <a href="javascript:void(0);" 
                   data-filename="${data[i].fileName || ''}"
  data-doctypename="${data[i].documentTypeName || ''}" 
                   data-customername="${data[i].customerName || ''}" 
                   data-partno="${data[i].partNo || ''}" 
                   data-partdesc="${data[i].partDesc || ''}" 
                   data-routingname="${data[i].routingName || ''}" 
                   data-retdate="${data[i].retDate || ''}" 
                   data-oprno="${data[i].oprNo || ''}"
                   onclick="viewFile(this)">
                    <i class="fas fa-eye btn btn-sm"></i>
                </a>
            </td>
            <td>
                <a href="javascript:void(0);" 
                   data-filename="${data[i].fileName || ''}" 
                   onclick="downloadFile(this)">
                    <i class="fas fa-download btn btn-sm"></i>
                </a>
            </td>
            <td>
                <div class="dropdown float-center">
                    <a href="#" class="dropdown-toggle arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                        <i class="mdi mdi-dots-vertical"></i>
                    </a>
                    <div class="dropdown-menu dropdown-menu-end">
                        <a href="javascript:void(0);" class="dropdown-item upload-link"
data-bs-toggle="modal"
                           data-bs-target="#doc-item"
                           data-filename="${data[i].fileName || ''}" 
                           data-doctypename="${data[i].documentTypeName || ''}" 
                           data-comments="${data[i].comments || ''}" 
                           data-fileextnname="${data[i].fileExtnName || ''}" 
                           data-documenttypeid="${data[i].documentTypeId || ''}" 
                           data-upload="1" 
                           data-deletiondate="${data[i].deletionDate || ''}" 
                           data-doclistid="${data[i].docListId || ''}" 
                           data-retdate="${data[i].retDate || ''}">Upload</a>
                        <a href="javascript:void(0);" class="dropdown-item edit-link"
 data-bs-toggle="modal"
                           data-bs-target="#doc-item"
                           data-filename="${data[i].fileName || ''}" 
                           data-doctypename="${data[i].documentTypeName || ''}" 
                           data-comments="${data[i].comments || ''}" 
                           data-fileextnname="${data[i].fileExtnName || ''}" 
                           data-documenttypeid="${data[i].documentTypeId || ''}" 
                           data-upload="2" 
                           data-deletiondate="${data[i].deletionDate || ''}" 
                           data-doclistid="${data[i].docListId || ''}" 
                           data-retdate="${data[i].retDate || ''}">Edit</a>
                        <a href="javascript:void(0);" class="dropdown-item delete-link" data-doclistid="${data[i].docListId || ''}"
                           onclick="DeleteDocList(this)">Delete</a>
                        <a href="javascript:void(0);" class="dropdown-item view-log-link"
data-bs-toggle="modal"
                           data-bs-target="#RefLogPopup"
                           data-doctypename="${data[i].documentTypeName || ''}" 
                           data-documenttypeid="${data[i].documentTypeId || ''}" 
                           data-doclistid="${data[i].docListId || ''}">View Log</a>
                    </div>
                </div>
            </td>
        </tr>
    `);

                var canShowApproval =
                    window.isAdmin === true ||
                    Number(window.approvePermissionId) === 5;
                if (data[i].docCat === 1 && canShowApproval) {
                    const approveTag = $(`
            <a href="javascript:void(0);" 
               class="dropdown-item open-approve-modal" 
               data-bs-toggle="modal" 
               data-bs-target="#ApprovPopup"
               data-docid="${data[i].docListId}"
               data-doctype="${data[i].documentTypeName}"
               data-uploadedby="${data[i].uploadedBy}"
               data-uploadedon="${data[i].updatedOnStr}">
                ${data[i].docStatus || ''}
            </a>`);
                    rowHtml.find('td').eq(3).html(approveTag); // Replace {docStatus} placeholder
                } else {
                    rowHtml.find('td').eq(3).html(''); // Clear {docStatus} if not applicable
                }

                if (data[i].docListId === 0) {
                    rowHtml.find('.edit-link').remove(); // Remove Edit link
                    rowHtml.find('.delete-link').remove(); // Remove Delete link
                }

                if (data[i].docListId !== 0) {
                    rowHtml.find('.upload-link').remove(); // Remove Upload link
                }

                if (data[i].mandatory === 'Y') {
                    rowHtml.find('.delete-link').remove(); // Remove Delete link for mandatory items
                }

                // Append the processed row to the table body
                $(tablebody).append(rowHtml);
            }

        }).catch((error) => {
            console.log(error);
        });

    }
}

$('#ItemMasterDataApprovalPopup').on('show.bs.modal', function (event) {
    var manufPartId = $("#PartId").val();
    var manufPartNo = $("#PartNo").val();
    var manfPartDesc = $("#PartDescription").val();
    var manfPart = manufPartNo + manfPartDesc;
    var manfpartype = $("#ManufacturedPartType option:selected").text();
   
    //var manffield =  $("#FieldsName").val();

    //var manfviewPartNo = $("ViewPartNo").val();
   
    document.getElementById('approvedataitemmaster');
    api.getbulk("/masters/ItemMasterDataChangeForApprover?partId=" + parseInt(manufPartId)).then((data) => {
        if (data && data.length > 0) {
            var lastRecord = data[data.length - 1];
            console.log(lastRecord);
            $("#ViewPartNo").val(manfPart);

            $("#UIName").val(manfpartype.replace(/\s+/g, '')+"info");
            $("#FieldsName").val(lastRecord.fieldName);

           

            //if (lastRecord.changed_by == "First Time Entry") {

            //    $("#PreValues").val("First Time Entry");
            //}
            //else {
            //  //  $("#Changed").val(lastRecord.Changed_by);
            //}


            //$("#ChangeValue").val(lastRecord.reasonForChange);

            
            if (lastRecord.firstTimeEntry == 'Y') {
                $("#PreValues").val("First Time Entry");
                $("#ChangeValue").val(lastRecord.reasonForChange);
                
            }
            else {
                
            }
            $("#Changed").val(lastRecord.changed_by);
           // $("#Changed").val(lastRecord.FirstTimeEntry);
           // $("approverComment").val(lastRecord);
        }
    });

    
});



    
         





