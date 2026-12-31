
var ba_masterparts = {};
var allfilteredpodatas = {};
let pendingApiCalls = 0;

function showLoader() {
    if (pendingApiCalls === 0) {
        $("#preloaderblurred").show();
    }
    pendingApiCalls++;
}

function hideLoader() {
    pendingApiCalls--;
    if (pendingApiCalls <= 0) {
        pendingApiCalls = 0;
        $("#preloaderblurred").hide();
    }
}

function loadPO() {
   // $("#preloaderblurred").show();
    showLoader();
    api.getbulk("/WorkOrder/GetAllInw_Recpt_HeaderInsp").then((data) => {
        data = data.filter(item => item.status >= 3);
        let totalSubCon = 0;
        let totalRawMaterial = 0;
        let totalBOF = 0;

        for (let i = 0; i < data.length; i++) {
            if (data[i].partType === "SubCon") {
                totalSubCon++; // Adjust based on the actual property name
            } else if (data[i].partType === "RawMaterial") {
                totalRawMaterial++;
            } else if (data[i].partType === "BOF") {
                totalBOF++;
            }
        }

        //console.log("Total SubCon:", totalSubCon);
        //console.log("Total RawMaterial:", totalRawMaterial);
        //console.log("Total BOF:", totalBOF);

        // Optionally, display these totals in the UI
        $("#subconInsp").text(totalSubCon);
        $("#rmInsp").text(totalRawMaterial);
        $("#bofInsp").text(totalBOF);
        //  $("#preloaderblurred").hide();
       
    }).catch((error) => {
       // $("#preloaderblurred").hide();
        console.error("Error fetching data:", error);
    }).finally(() => {
        hideLoader();
    });
}

function InwardPo() {
    showLoader();
  //  $("#preloaderblurred").show();
    api.getbulk("/WorkOrder/GetAllPodetailswithsubcon").then((data) => {
        data = data.filter(item => item.status == 2);
        let totalSubCon = 0;
        let totalRawMaterial = 0;
        let totalBOF = 0;

        for (let i = 0; i < data.length; i++) {
            if (data[i].partType === "SubCon") {
                totalSubCon++; // Adjust based on the actual property name
            } else if (data[i].partType === "RawMaterial") {
                totalRawMaterial++;
            } else if (data[i].partType === "BOF") {
                totalBOF++;
            }

        }
        //console.log("Total SubCon:", totalSubCon);
        //console.log("Total RawMaterial:", totalRawMaterial);
        //console.log("Total BOF:", totalBOF);
        $("#subconInw").text(totalSubCon);
        $("#rmInw").text(totalRawMaterial);
        $("#bofInw").text(totalBOF);
     // $("#preloaderblurred").hide();

    }).catch((error) => {
         // $("#preloaderblurred").hide();
        console.error("Error fetching data:", error);
    }).finally(() => {
        hideLoader();
    });
}

function loadNCLog() {
    var tablebody = $("#NcGrid tbody");
    $(tablebody).html("");//empty tbody
    showLoader();
    //$("#preloaderblurred").show();
    api.getbulk("/workOrder/GetAllNcLog").then((data) => {
        let totalInhouse = 0;
        let totalSubCon = 0;
        let totalRawMaterial = 0;
        let totalBOF = 0;
        data = data.filter(x => x.nC_Log_status_Id === 1);
        for (let i = 0; i < data.length; i++) {
            if (data[i].partType === "SubCon") {
                totalSubCon++;
            } else if (data[i].partType === "RawMaterial") {
                totalRawMaterial++;
            } else if (data[i].partType === "BOF") {
                totalBOF++;
            }
            else if (data[i].partType === "ManufacturedPart" || data[i].partType === "Assembly") {
                totalInhouse++;
            }
        }
        $("#ncInhouse").text(totalInhouse);
        $("#ncSubCon").text(totalSubCon);
        $("#ncRm").text(totalRawMaterial);
        $("#ncBof").text(totalBOF);
        //$("#preloaderblurred").hide();
    }).catch((error) => {
        // $("#preloaderblurred").hide();
        console.error("Error fetching data:", error);
    }).finally(() => {
        hideLoader();
    });
}
function LoadPartsExist() {
    var companyText = $("#CustomerSel").find('option:selected').text();

    if (ba_masterparts.length > 0) {
        var tablebody = $("#tbl-ba-existingparts tbody");
        $(tablebody).html("");//empty tbody
        let i = 0;
        if (ba_masterparts.length > 0) {
            ba_masterparts = ba_masterparts.filter(item => item.finalPart === "Y" && item.company === companyText);
            for (i = 0; i < ba_masterparts.length; i++) {
                $(tablebody).append(AppUtil.ProcessTemplateDataNew("BAParts", ba_masterparts[i], i));
            }
        }
    }
    else {
        $("#preloaderblurred").show();
        api.get("/masters/masterparts").then((data) => {
            ba_masterparts = data;
            var tablebody = $("#tbl-ba-existingparts tbody");
            $(tablebody).html("");//empty tbody
            let i = 0;
            if (ba_masterparts.length > 0) {
                ba_masterparts = ba_masterparts.filter(item => item.finalPart === "Y" &&  item.company === companyText);
                for (i = 0; i < ba_masterparts.length; i++) {
                    $(tablebody).append(AppUtil.ProcessTemplateDataNew("BAParts", ba_masterparts[i], i));
                }
            }
            $("#preloaderblurred").hide();
        }).catch((error) => {
            $("#preloaderblurred").hide();
        });
    }
}
function copyPartData() {

    if (ba_masterparts.length == 0) {
        alert("Please load parts again...");
        return;
    }
    else {
        //alert("calling copyData");
    }
    var radiochkd = $('input[name=radiopartba]:checked');
    var selval = radiochkd.val();
    var data = ba_masterparts;
    //$('#SalesCustomerOrderId').val();
    var partId = data[selval].partId;
    $("#popup7PartNoField").val(
        data[selval].partNo + "/" + data[selval].description
    );

    $("#Popup7partId").val(data[selval].partId);

    document.getElementById("btn-close-ba-ExistingParts").click();
    //$.ajax({
    //    type: "GET",
    //    url: "/masters/CheckPartNoInDocList",
    //    data: { partId: partId },
    //    success: function (response) {
    //        if (!response) {
    //            alert("This Part Doesnot Have Required Document.");
    //            return;
    //        }
    //        else {
    //            $("#popup7PartNoField").val(data[selval].partNo + "/" + data[selval].description);
    //            $("#Popup7partId").val(data[selval].partId);
    //            document.getElementById("btn-close-ba-ExistingParts").click();
    //        }
    //    }
    //});
}
function loadCustomers(CompanyOrSupplier) {//pass the element name
    var compSelect = $('#' + CompanyOrSupplier);//should be a select2 dropdown
    if (!compSelect.length)
        return;
    compSelect.empty();
    ////debugger;
    var div_data = "<option value=''>--Select--</option>";
    compSelect.append(div_data);
    api.get("/masters/customers").then((data) => {
        for (i = 0; i < data.length; i++) {
            div_data = "<option value='" +
                data[i].companyId + "'>" +
                data[i].companyName +
                "</option>";
            compSelect.append(div_data);
        }
    }).catch((error) => {
        //console.log(error);
    });
}
function LoadCustDesc(CompanyOrSupplier) {//pass the element name
    var compSelect = $('#' + CompanyOrSupplier);//should be a select2 dropdown
    if (!compSelect.length)
        return;
    compSelect.empty();
    ////debugger;
    var div_data = "<option value=''>--Select--</option>";
    compSelect.append(div_data);
    api.get("/workorder/GetAllCust_NC_Decision").then((data) => {
        for (i = 0; i < data.length; i++) {
            div_data = "<option value='" +
                data[i].cust_DecisionId + "'>" +
                data[i].cust_Decision +
                "</option>";
            compSelect.append(div_data);
        }
    }).catch((error) => {
        //console.log(error);
    });
}

function LoadPOLines(customerOrderId) {
    $("#btnExistBtn").prop("disabled", false);
    var compSelect = $('#NcPo');//should be a select2 dropdown
    compSelect.empty();;
    var div_data = "<option value=''>--Select--</option>";
    compSelect.append(div_data);
    allfilteredpodatas = {};
    $("#preloaderblurred").show();
    api.get("/businessaquisition/getcustorders").then((gcdata) => {
        var gcdata = gcdata.filter(item => item.customerId == customerOrderId);
        api.get("/businessaquisition/getsalesorders?customerOrderId=" + gcdata[0].customerOrderId).then((sodata) => {
            var custwoids = sodata.map(item => item.workOrderId);
            api.getbulk("/WorkOrder/GetAllProcPlan").then((procplan) => {
                var allfilteredprocdata = procplan.filter(item => custwoids.includes(item.partId));
                api.getbulk("/WorkOrder/GetAllPodetails").then((podata) => {
                    var allfilteredprocids = allfilteredprocdata.map(item => item.procPlanId);
                    var allfilteredpodata = podata.filter(item => allfilteredprocids.includes(item.partId));
                    //console.log(allfilteredpodata);
                    allfilteredpodatas = allfilteredpodata;
                    for (i = 0; i < allfilteredpodata.length; i++) {
                        div_data = "<option value='" +
                            allfilteredpodata[i].poDetailsId + "'>" +
                            allfilteredpodata[i].poReference +
                            "</option>";
                        compSelect.append(div_data);
                    }
                    if (allfilteredpodata.length > 0) {
                        $("#btnExistBtn").prop("disabled", true);
                    } else {
                        $("#btnExistBtn").prop("disabled", false);
                    }
                    $("#preloaderblurred").hide();
                }).catch((error) => {
                    $("#preloaderblurred").hide();
                });
            }).catch((error) => {
                $("#preloaderblurred").hide();
            });

        }).catch((error) => {
            $("#preloaderblurred").hide();
        });
    }).catch((error) => {
        $("#preloaderblurred").hide();
    });
                
}
$(document).ready(function () {
   InwardPo();
    loadNCLog();
    loadPO();
    loadCustomerDispatchCount();
    loadMisCount();
    loadNonWrkList();
    setup();
    loadNCshopdisposal();
    loadNCinwarddisposal();
    $("#CustomerSel").on("change", function () {
        var selval = $(this).val().toLowerCase();
        LoadPOLines(selval);
    });
    $("#DecisionTaken").on("change", function () {
        var selval = $(this).val().toLowerCase();
        if (parseInt(selval) === 5) {
            $("#OtherDetailsDiv").show();
            $("#OtherDetails").show();
            $("#OthersLbl").show();
        } else {
            $("#OtherDetailsDiv").hide();
            $("#OthersLbl").hide();
            $("#OtherDetails").hide();
        }
    });
    $("#NcPo").on("change", function () {
        var selval = $(this).val().toLowerCase();
        var partid = allfilteredpodatas.filter(item => item.poDetailsId === parseInt(selval));
        $("#popup7PartNoField").val(partid[0].partNo);
        $("#Popup7partId").val(partid[0].partId);
        if (partid.length > 0) {
            $("#btnExistBtn").prop("disabled", true);
            $("#CustNcUnit").text("Nos")
        } else {
            $("#btnExistBtn").prop("disabled", false);
        }
    });
    $('#popup14').on('hidden.bs.modal', function (event) {
        $("#NcPo").val("");
        $("#popup7PartNoField").val("");
        $("#Popup7partId").val("");
        $("#CustNcRef").val("");
        $("#BallonNo").val("");
        $("#NcBallonFeature").val("");
        $("#NcDEscription").val("");
        $("#NcQunatity").val("");
        $("#AnyOtherDetails").val("");
        var NcBallonFeature = document.getElementById('NcBallonFeature');
        NcBallonFeature.style.border = '';
        var NcDEscription = document.getElementById('NcDEscription');
        NcDEscription.style.border = '';
        var NcQunatity = document.getElementById('NcQunatity');
        NcQunatity.style.border = '';
        var DecisionTaken = document.getElementById('DecisionTaken');
        DecisionTaken.style.border = '';
        var OtherDetails = document.getElementById('OtherDetails');
        OtherDetails.style.border = '';
        var CustomerSel = document.getElementById('CustomerSel');
        CustomerSel.style.border = '';
    });
    $('#popup14').on('show.bs.modal', function (event) {
        $("#OthersLbl").hide();
        $("#OtherDetails").hide();
        $("#OtherDetailsDiv").hide();
        loadCustomers("CustomerSel");
        LoadCustDesc("DecisionTaken");
        var firstText = $('.dropdown-menu a:first span').text().trim();
        $("#NcDataEntredBy").val(firstText);
        var today = new Date();

        // Format it as DD-MM-YYYY
        var formattedDate = String(today.getDate()).padStart(2, '0') + '-' +
            String(today.getMonth() + 1).padStart(2, '0') + '-' +
            today.getFullYear();

        // Set the value in the input field
        $("#NcDateEntry").val(formattedDate);
    });
    $("#btnExistBtn").on("click", function () {
        $("#ba_existing-part").modal("show");
        LoadPartsExist();
    });
    $('#ba_existing-part').on('show.bs.modal', function (event) {
        document.getElementById('popup14').style.filter = 'blur(5px)';
    });
    $('#ba_existing-part').on('hidden.bs.modal', function (event) {
        document.getElementById('popup14').style.filter = 'none';
    });

    $("#SaveCustNc").on("click", function () {
        var BallonNo = $("#BallonNo").val();
        var NcBallonFeature = $("#NcBallonFeature").val();
        var NcDEscription = $("#NcDEscription").val();
        var CustNcRef = $("#CustNcRef").val();
        var OtherDetails = $("#OtherDetails").val();
        var AnyOtherDetails = $("#AnyOtherDetails").val();
        var NcQunatity = parseInt($("#NcQunatity").val());
        var P7InwHeaderId = parseInt($("#P7InwHeaderId").val());
        var P7PartId = parseInt($("#Popup7partId").val());
        var P7NcId = parseInt($("#P7NcId").val());
        var DecisionTaken = parseInt($("#DecisionTaken").val());
        var CustomerSel = parseInt($("#CustomerSel").val());
        var NcPo = parseInt($("#NcPo").val());
        if (CustomerSel === 0 || isNaN(CustomerSel)) {
            var newNamevalidate = document.getElementById('CustomerSel');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('CustomerSel');
            newNamevalidate.style.border = '';
        }
        if (DecisionTaken === 0 || isNaN(DecisionTaken)) {
            var newNamevalidate = document.getElementById('DecisionTaken');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('DecisionTaken');
            newNamevalidate.style.border = '';
        }
        if (DecisionTaken == 5) {
            if (OtherDetails.length === 0) {
                var newNamevalidate = document.getElementById('OtherDetails');
                newNamevalidate.style.border = '2px solid red';
                return false;
            } else {
                var newNamevalidate = document.getElementById('OtherDetails');
                newNamevalidate.style.border = '';
            }
        } else {
            OtherDetails = "-";
        }
        if (NcBallonFeature.length === 0) {
            var newNamevalidate = document.getElementById('NcBallonFeature');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('NcBallonFeature');
            newNamevalidate.style.border = '';
        }
        if (NcDEscription.length === 0) {
            var newNamevalidate = document.getElementById('NcDEscription');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('NcDEscription');
            newNamevalidate.style.border = '';
        }
        if (NcQunatity === 0 || isNaN(NcQunatity)) {
            var newNamevalidate = document.getElementById('NcQunatity');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('NcQunatity');
            newNamevalidate.style.border = '';
        }
        var decl = 'N';
        if (isNaN(P7NcId)) {
            P7NcId = 0;
        }
        var rowData = {
            insp_Outcome_Details_Id: parseInt(P7NcId),
            inw_Recpt_Header_Id: 0,
            inw_Recpt_Part_No_Id: P7PartId,
            balloon_No: BallonNo,
            balloon_No_Dir: NcBallonFeature,
            feature_Descrip: NcDEscription,
            nC_Descrip: NcDEscription,
            nC_Qnty: NcQunatity,
            decl_by_Supplier: decl,
            storage_Location: 3,
            nC_Log_status_Id: 1,
            nC_Entry_User: 1,
            cust_PO: NcPo,
            customer_NC_Ref: CustNcRef,
            nC_Cust_ID: DecisionTaken,
            other_Detail: OtherDetails,
            nC_Entry_date: new Date().toISOString().slice(0, 19),
            cust_comment: AnyOtherDetails,
            wo_Id: 0,
            so_Id: 0,
            cust_NC_date: 0,
            verified_Cutoff_Dt: 0,
            verification_done_by: 0,
            verified_Cutoff_Comment: 0
        };

        api.post("/WorkOrder/PostNcLog", rowData).then((data) => {
                alert("Customer Non Conformance Data Entry Saved");
                $("#popup14").modal("hide");
        }).catch((error) => {

        });
        //$.ajax({
        //    type: "POST",
        //    url: '/workOrder/PostNcLog',
        //    contentType: "application/json; charset=utf-8",
        //    headers: { 'Content-Type': 'application/json' },
        //    data: JSON.stringify(rowData),
        //    dataType: "json",
        //    success: function (result) {
        //        alert("Customer Non Conformance Data Entry Saved");
        //        $("#popup14").modal("hide");
        //    }
        //});
    });
});
function loadCustomerDispatchCount() {

    api.getbulk("/WorkOrder/CustomerDispatchData")
        .then(function (data) {

            console.log("Customer Dispatch Data:", data);

            var dispatchCount = data.length;

            // Show count in both places
            $("#dispatchCount").text(dispatchCount);
            $("#dispatchPendingCount").text(dispatchCount);

            var dispatchLink = $("#customerDispatchLink");

            if (dispatchCount === 0) {

                // Disable Dispatch
                dispatchLink
                    .addClass("disabled")
                    .css({
                        "pointer-events": "none",
                        "opacity": "0.5",
                        "cursor": "not-allowed"
                    });

                dispatchLink.attr("aria-disabled", "true");

            } else {

                // Enable Dispatch
                dispatchLink
                    .removeClass("disabled")
                    .css({
                        "pointer-events": "auto",
                        "opacity": "1",
                        "cursor": "pointer"
                    });

                dispatchLink.removeAttr("aria-disabled");
            }

        })
        .catch(function (error) {

            console.error("Customer Dispatch Count Error:", error);

            // Optional: Disable if API fails
            $("#customerDispatchLink")
                .addClass("disabled")
                .css({
                    "pointer-events": "none",
                    "opacity": "0.5"
                });
        });
}
function loadMisCount() {
    $("#preloaderblurred").show();
    api.getbulk("/workOrder/GetAllMatl_Issue_List").then((data) => {
        let unique = [];
        let seen = new Set();

        for (let item of data) {
            // Build unique key including opNo to allow different operations
            let key = `${item.shop}|${item.woNumber}|${item.partNo}|${item.routingName}|${item.opNo}`;

            if (!seen.has(key)) {
                seen.add(key);
                unique.push(item);
            }
        }
        var datacount = unique.length;
        $("#subcon").text(datacount);
        
        $("#preloaderblurred").hide();
    }).catch((error) => {
        $("#preloaderblurred").hide();
    });
    api.getbulk("/workOrder/GetAllIssueSubCon").then((data) => {
        var datacount = data.length;
        $("#shop").text(datacount);
   
        $("#preloaderblurred").hide();
    }).catch((error) => {
        $("#preloaderblurred").hide();
    });
}

function loadNonWrkList() {
    var tablebody = $("#nonplanworktblGridbody");
    $(tablebody).html("");//empty tbody

    api.getbulk("/workOrder/GetAllNon_Plan_Wk_ListDataforsetup").then((data) => {
        var datacount = data.length;
        $("#Nonplancount").text(datacount);

    }).catch((error) => {
    });
}
function setup() {
    $("#preloaderblurred").show();
 
api.getbulk('/WorkOrder/GetSetupSummaryByShop')
    .then((data) => {

        $("#setup").text(0);
        $("#approval").text(0);
        $("#bookout").text(0);

        if (data.length > 0) {
            const totalSetup = data.reduce(
                (sum, item) => sum + item.waitingForSetupStart, 0
            );

            const totalApproval = data.reduce(
                (sum, item) => sum + item.readyForSetupApproval, 0
            );

            const totalBookout = data.reduce(
                (sum, item) => sum + item.bookout, 0
            );

            $("#setup").text(totalSetup);
            $("#approval").text(totalApproval);
            $("#bookout").text(totalBookout);
        }

        $("#preloaderblurred").hide();
    })
    .catch((error) => {
        $("#preloaderblurred").hide();
        console.error(error);
    });
 

}

function loadNCinwarddisposal() {

    $("#preloaderblurred").show();
    var tablebody = $("#NcGridInward tbody");
    $(tablebody).html("");//empty tbody
    api.getbulk("/workOrder/GetAllInwardNCDisposalList").then((data) => {
        data = data.filter(item => item.nC_Disp_Complete === "N");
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
        let totalSubCon = 0;
        let totalRawMaterial = 0;
        let totalBOF = 0;
        
        for (let i = 0; i < data.length; i++) {
            if (data[i].partType === "SubCon") {
                totalSubCon++;
            } else if (data[i].partType === "RawMaterial") {
                totalRawMaterial++;
            } else if (data[i].partType === "BOF") {
                totalBOF++;
            }
           
        }
        $("#ncworkSubCon").text(totalSubCon);
        $("#ncworkRm").text(totalRawMaterial);
        $("#ncworkBof").text(totalBOF);


        $("#preloaderblurred").hide();
        //loadSelectNCDispDecision();
    }).catch((error) => {
        console.error("NC Log fetch error:", error);
        $("#preloaderblurred").hide();
    });



}

function loadNCshopdisposal() {

    $("#preloaderblurred").show();
    var tablebody = $("#NcGridShop tbody");
    $(tablebody).html("");//empty tbody
    api.getbulk("/workOrder/GetAllShopNCDisposalList").then((data) => {
        data = data.filter(item => item.nC_Disp_Complete === "N");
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
        let totalinhouse = 0;
        for (let i = 0; i < data.length; i++) {
            totalinhouse++;

        }
        $("#ncworkInhouse").text(totalinhouse);
        $("#preloaderblurred").hide();
        //loadSelectNCDispDecision();
    }).catch((error) => {
        console.error("NC Log fetch error:", error);
        $("#preloaderblurred").hide();
    });



}