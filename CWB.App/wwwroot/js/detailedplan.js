var noofWOCreation = [];
var subcontotal = 0;
var butcount = 0;
var modalStack = [];
$(document).on("show.bs.modal", ".modal", function () {

    var currentModal = $(this);

    if (modalStack.length > 0) {

        modalStack[modalStack.length - 1]
            .find(".modal-content")
            .addClass("modal-stack-blur");

    }

    modalStack.push(currentModal);

});

$(document).on("hidden.bs.modal", ".modal", function () {

    modalStack.pop();

    if (modalStack.length > 0) {

        modalStack[modalStack.length - 1]
            .find(".modal-content")
            .removeClass("modal-stack-blur");

    }

});
$("#misgrid1").hide();
function loadWO() {
    api.getbulk("/WorkOrder/AllProductionWo").then((data) => {
        data = data.filter(item => item.active !== 2);
         
        var tablebody = $("#detailedPlanWo tbody");
        $(tablebody).html("");//empty tbody
        if (butcount == 0) {
            $("#ReleaseWo").prop("disabled", true);
            $("#CalculateMatlReq").prop("disabled", true);
           // $("#MatlBtn").prop("disabled", true);
            $("#DetailedProcPlanBtns").hide();
            $("#DetailedStatusMsg").hide();
        }
        //console.log(data);
        if (data.length === 0) {
            // 2. Insert the "No Records Found" row
            // We assume a standard table has a 6-column span (adjust 'colspan' as needed for your table)
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $(tablebody).append(noRecordsRow);
        }
        var disableButtons = false;
        for (i = 0; i < data.length; i++) {
            butcount = 1;
            const testData = data[i].testData;
            const split = data[i].splitParentWoId;


            let row = AppUtil.ProcessTemplateData("detailedPlanWoRow", data[i]);
            let $row = $(row);
            if (testData === "N" || split>0) {
                $row.find(".editwo").hide();
            } else {
                $row.find(".editwo").show();
            }
            if (testData === "Y" && data[i].redoDetailedPlanning == 1) {
                disableButtons = true;
            }

            //data[i].strStatus = WoOrdStatus[data[i].status];
            //data[i].woType = "";
            $(tablebody).append($row);
        }
        if (disableButtons) {
            $("#SimulationMenu").prop("disabled", true);
            $("#RedoDetailedPlanning").prop("disabled", false);
        }
        else {
            $("#SimulationMenu").prop("disabled", false);
            $("#RedoDetailedPlanning").prop("disabled", true);
        }
        const customerChildParts = data.filter((workOrder) => workOrder.partType === 1);
        const count = customerChildParts.length;
        $('#noOfChildPart').text("0");
        const assy = data.filter((workOrder) => workOrder.partType === 2);
        const countassy = assy.length;
        $('#noOfAssyBomExploded').text(countassy);
        const workOrdersWithStatus1 = data.filter((workOrder) => workOrder.status === 1);
        const totalcount = workOrdersWithStatus1.length;
        $('#noOfWo').text(0);
        $('#noOfChildPartInhouse').text(count);
        $('#noOfChildPartSubCon').text(0);
        const relase = data.filter((workOrder) => workOrder.woRelease === "Y");
        const relcount = relase.length;
        $('#noOfChildPartWoRelease').text(relcount);
    }).catch((error) => {
    });
}

function landingPage() {
    //api.getbulk("/WorkOrder/AllWorkOrders").then((data) => {
    //    const workOrdersWithStatus1 = data.filter((workOrder) => workOrder.status === 1);
    //    const count = workOrdersWithStatus1.length;
    //    $('#noOfWo').text(count);
    //}).catch((error) => {
    //});
    //api.getbulk("/WorkOrder/AllProductionWo").then((data) => {
    //    const customerChildParts = data.filter((workOrder) => workOrder.partType === 1);
    //    const count = customerChildParts.length;
    //    $('#noOfChildPart').text(count);
    //}).catch((error) => {
    //});
    //api.getbulk("/WorkOrder/GetAllBomlist").then((data) => {
    //    const count = data.length;
    //    $('#noOfAssyBomExploded').text(count);
    //    const manfParts = data.map((bom) => bom.child_Part_No_Type == "ManufacturedPart");
    //    const bofparts = data.map((bom) => bom.child_Part_No_Type == "BOF");

    //    // Get the unique manufacturer parts
    //    const uniqueManfParts = [...new Set(manfParts)];
    //    const uniqueBofParts = [...new Set(bofparts)];

    //    // Get the common manufacturer parts (i.e., parts that appear more than once)
    //    const commonManfParts = manfParts.filter((part, index, array) => array.indexOf(part) !== index);
    //    const CommonBofParts = bofparts.filter((part, index, array) => array.indexOf(part) !== index);

    //    // Get the count of common manufacturer parts
    //    const commonManfPartsCount = commonManfParts.length;
    //    const commonBofPartsCount = CommonBofParts.length;

    //    // Get the count of unique manufacturer parts
    //    const uniqueManfPartsCount = uniqueManfParts.length;
    //    const uniqueBofCount = uniqueBofParts.length;

    //    // Update the UI
    //    $('#noOfCommonManfParts').text(commonManfPartsCount);
    //    $('#totalNoOfUniqueManfParts').text(uniqueManfPartsCount);
    //    $('#noOfCommonBOFParts').text(commonBofPartsCount);
    //    $('#totalNoOfUniqueBOFParts').text(uniqueBofCount);
    //}).catch((error) => {
    //});
    //api.getbulk("/WorkOrder/GetAllProcPlan").then((data) => {
    //    const count = data.map((raw) => raw.partType == "RawMaterial");
    //    $('#noOfRMPart').text(count.length);
    //    const rmparts = data.filter((raw) => raw.partType === "RawMaterial").map((raw) => raw.partNo);
    //    const uniqueRMParts = [...new Set(rmparts)];

    //    const commonRMParts = rmparts.filter((part, index, array) => array.indexOf(part) !== index);
    //    const commonRMPartsCount = commonRMParts.length;
    //    const uniqueRMPartsCount = uniqueRMParts.length;

    //    // Get the count of unique manufacturer parts
    //    //const uniqueRMPartsCount = uniqueRMParts.length;
    //    $('#noOfCommonRMPart').text(commonRMPartsCount);
    //    $('#totalNoOfUniqueRMPart').text(uniqueRMPartsCount);

    //}).catch((error) => {
    //});
}

function getWorkOrderStatus(productionWoData, workOrderId) {
    for (var i = 0; i < productionWoData.length; i++) {
        if (productionWoData[i].woId === workOrderId) {
            return productionWoData[i].status;
        }
    }
    return null;
}

function loadProcPlan() {
    $("#preloaderblurred").show();
    api.getbulk("/WorkOrder/GetAllProcPlan").then((data) => {
        
       
        //console.log(data);
       

        var tablebody = $("#ProcPlanGrid tbody");
        $(tablebody).html("");//empty tbody
        for (i = 0; i < data.length; i++) {
            var rowData = data[i];
            //var workOrderStatus = getWorkOrderStatus(productionWoData, rowData.workOrderId);
            //if (workOrderStatus !== 3 && workOrderStatus !== 4) {
            //    rowData.checkboxDisabled = true;
            //} else {
            //    rowData.checkboxDisabled = false;
            //}
            rowData.woType = "Prodn";
            // $(tablebody).append(AppUtil.ProcessTemplateData("ProcPlanRow", rowData));
            var rowHtml = AppUtil.ProcessTemplateData("ProcPlanRow", rowData);
            $(tablebody).append(rowHtml);
            if (rowData.parentProcplanId > 0) {
                $(tablebody).find("tr").last().find(".editProcPlan").hide();
            }
            // Apply the disabled attribute based on checkboxDisabled
            //if (rowData.checkboxDisabled) {
            //    $(tablebody).find('tr').last().find('input[type="checkbox"]').prop('disabled', true);
            //} else {
            //    $(tablebody).find('tr').last().find('input[type="checkbox"]').prop('disabled', false);
            //}
        }
        //$(tablebody).html("");//empty tbody
        //api.getbulk("/WorkOrder/AllProductionWo").then((productionWoData) => {
           
        //    const count = data.map((raw) => raw.partType == "RawMaterial");
        //    $('#noOfRMPart').text(count.length);
        //    const rmparts = data.filter((raw) => raw.partType === "RawMaterial").map((raw) => raw.partNo);
        //    const uniqueRMParts = [...new Set(rmparts)];

        //    const commonRMParts = rmparts.filter((part, index, array) => array.indexOf(part) !== index);
        //    const commonRMPartsCount = commonRMParts.length;
        //    const uniqueRMPartsCount = uniqueRMParts.length;

        //    // Get the count of unique manufacturer parts
        //    //const uniqueRMPartsCount = uniqueRMParts.length;
        //    $('#noOfCommonRMPart').text(commonRMPartsCount);
        //    $('#totalNoOfUniqueRMPart').text(uniqueRMPartsCount);
            $("#preloaderblurred").hide();
        //}).catch((error) => { });
    }).catch((error) => {
        $("#preloaderblurred").hide();
    });
}

function loadBomList() {
    api.getbulk("/WorkOrder/GetAllBomlist").then((data) => {
        var tablebody = $("#BomListGrid tbody");
        $(tablebody).html("");//empty tbody
        //console.log(data);
        if (data.length === 0) {
            // 2. Insert the "No Records Found" row
            // We assume a standard table has a 6-column span (adjust 'colspan' as needed for your table)
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $(tablebody).append(noRecordsRow);
        }
        for (i = 0; i < data.length; i++) {
            $(tablebody).append(AppUtil.ProcessTemplateData("BomListRow", data[i]));
        }
        const count = data.length;
        $('#noOfAssyBomExploded').text(count);
        const manfParts = data.map((bom) => bom.child_Part_No_Type == "ManufacturedPart");
        const bofparts = data.map((bom) => bom.child_Part_No_Type == "BOF");

        // Get the unique manufacturer parts
        const uniqueManfParts = [...new Set(manfParts)];
        const uniqueBofParts = [...new Set(bofparts)];

        // Get the common manufacturer parts (i.e., parts that appear more than once)
        const commonManfParts = manfParts.filter((part, index, array) => array.indexOf(part) !== index);
        const CommonBofParts = bofparts.filter((part, index, array) => array.indexOf(part) !== index);

        // Get the count of common manufacturer parts
        const commonManfPartsCount = commonManfParts.length;
        const commonBofPartsCount = CommonBofParts.length;

        // Get the count of unique manufacturer parts
        const uniqueManfPartsCount = uniqueManfParts.length;
        const uniqueBofCount = uniqueBofParts.length;

        // Update the UI
        $('#noOfCommonManfParts').text(commonManfPartsCount);
        $('#totalNoOfUniqueManfParts').text(uniqueManfPartsCount);
        $('#noOfCommonBOFParts').text(commonBofPartsCount);
        $('#totalNoOfUniqueBOFParts').text(uniqueBofCount);
    }).catch((error) => {
    });
}

function loadMcTimeListDetail() {
    api.getbulk("/WorkOrder/GetAllMcTimeList").then((data) => {
        var tablebody = $("#MachineTimeListDetail tbody");
        $(tablebody).html("");//empty tbody
        //console.log(data);
        if (data.length === 0) {
            // 2. Insert the "No Records Found" row
            // We assume a standard table has a 6-column span (adjust 'colspan' as needed for your table)
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $(tablebody).append(noRecordsRow);
        }
        for (i = 0; i < data.length; i++) {
            $(tablebody).append(AppUtil.ProcessTemplateData("MachineTimeListDetailRow", data[i]));
        }
        var tablebodysummary = $("#McTimeListSummary tbody");
        $(tablebodysummary).html("");//empty tbody
        //console.log(data);
        var result = [];
        const combinedData = {};
       
        data.forEach((item) => {
            if (!combinedData[item.machineTypeName]) {
                combinedData[item.machineTypeName] = { ...item }; // copy all properties from item
            } else {
                // Combine the data if machineTypeName is the same
                combinedData[item.machineTypeName].totalPlanTime += item.totalPlanTime;
            }
        });
        result = Object.values(combinedData);
        for (i = 0; i < result.length; i++) {
            $(tablebodysummary).append(AppUtil.ProcessTemplateData("McTimeListSummaryRow", result[i]));
        }
    }).catch((error) => {
    });
}

function reloadWO(reloadOption, partid) {
    api.getbulk("/WorkOrder/ReloadProductionWo?reloadoption=" + reloadOption + "&partid=" + partid).then((data) => {
        var tablebody = $("#Popup4Grid tbody");
        $(tablebody).html("");//empty tbody
        //console.log(data);
        if (data.length === 0) {
            // 2. Insert the "No Records Found" row
            // We assume a standard table has a 6-column span (adjust 'colspan' as needed for your table)
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $(tablebody).append(noRecordsRow);
        }
        for (i = 0; i < data.length; i++) {
            //data[i].strStatus = WoOrdStatus[data[i].status];
            $(tablebody).append(AppUtil.ProcessTemplateData("Popup4GridRow", data[i]));
        }
    }).catch((error) => {
    });
}

function p2reloadWO(reloadOption, partid) {
    api.getbulk("/WorkOrder/ReloadProductionWo?reloadoption=" + reloadOption + "&partid=" + partid).then((data) => {
        var tablebody = $("#MulitpleWOs tbody");
        $(tablebody).html("");//empty tbody
        //console.log(data);
        if (data.length === 0) {
            // 2. Insert the "No Records Found" row
            // We assume a standard table has a 6-column span (adjust 'colspan' as needed for your table)
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $(tablebody).append(noRecordsRow);
        }
        for (i = 0; i < data.length; i++) {
            //data[i].strStatus = WoOrdStatus[data[i].status];
            $(tablebody).append(AppUtil.ProcessTemplateData("MultipleWoRow", data[i]));
        }
    }).catch((error) => {
    });
}
$(window).on('load', function () {
    loadWO();
    loadProcPlan();
    loadBomList();
    loadMcTimeListDetail();
   // $("#misgrid2").hide();
    $("#misgrid1").hide();
    $("#DownloadWo").hide();
});

$(document).ready(function () {
    //loadWO();
    //loadProcPlan();
    //loadBomList();
    //landingPage();
    //loadMcTimeListDetail();

    $('#select-all-checkbox-in-wo').change(function () {
        if ($(this).is(":checked")) {
            $('#detailedPlanWo tbody').find('input[type="checkbox"]').prop('checked', true);
            $('#ReleaseWo').prop('disabled', false);
        } else {
            $('#detailedPlanWo tbody').find('input[type="checkbox"]').prop('checked', false);
            $('#ReleaseWo').prop('disabled', true);
        }
    });
    function handleCheckboxChange() {
        var checkboxes = $("#detailedPlanWo tbody input[type='checkbox']:checked");

        if (checkboxes.length === 0) {
            $('#ReleaseWo').prop('disabled', true);
        } else {
            $('#ReleaseWo').prop('disabled', false);
        }
    }
    $('#detailedPlanWo tbody').on('change', 'input[type="checkbox"]', handleCheckboxChange);
    handleCheckboxChange();


    $('#select-all-checkbox-in-procplan').change(function () {
        if ($(this).is(":checked")) {
            $('#ProcPlanGrid tbody').find('input[type="checkbox"]').each(function () {
                if (!$(this).prop('disabled')) {
                    $(this).prop('checked', true);
                }
            });
            $('#ReleasePo').prop('disabled', false);
            //$('#UpdateMOQ').prop('disabled', false);
        } else {
            $('#ProcPlanGrid tbody').find('input[type="checkbox"]').prop('checked', false);
            $('#ReleasePo').prop('disabled', true);
            //$('#UpdateMOQ').prop('disabled', true);
        }
    });

    function handleCheckboxChangePP() {
        var checkboxes = $("#ProcPlanGrid tbody input[type='checkbox']:checked");

        if (checkboxes.length === 0) {
            $('#ReleasePo').prop('disabled', true);
            //$('#UpdateMOQ').prop('disabled', true);
        } else {
            $('#ReleasePo').prop('disabled', false);
            //$('#UpdateMOQ').prop('disabled', false);
        }
    }
    $('#ProcPlanGrid tbody').on('change', 'input[type="checkbox"]', handleCheckboxChangePP);
    handleCheckboxChangePP();

    $('#popup1').on('shown.bs.modal', function (event) {
        var soqty = $('#SoQty').val();
        var qntyonhand = $('#QtyOnHand').val();
        var balqnty = soqty - qntyonhand;
        $('#BalQty').val(balqnty);
        // Select all checkboxes in the table with the class 'rowMCheckbox'
        const checkboxes = document.querySelectorAll('#multipleSO .rowMCheckbox');

        // Define the function to update the total quantity
        function updateTotalQty() {
            let total = 0; // Initialize the total variable
            let soid = 0;
            var reqdate = "";
            // Iterate over all checkboxes
            checkboxes.forEach(checkbox => {
                if (checkbox.checked) { // Check if the checkbox is checked
                    // Traverse to the row and find the quantity in the 4th cell (index 3)
                    const row = checkbox.closest('tr'); // Using closest() for better readability
                    const qty = parseInt(row.querySelector('td:nth-child(4)').textContent, 10); // Get the quantity value from the 4th cell
                    soid = parseInt(row.querySelector('td:nth-child(1)').textContent, 10);
                    reqdate = row.querySelector('td:nth-child(7)').textContent
                    if (!isNaN(qty)) { // Ensure that the qty is a valid number
                        total += qty; // Add the quantity to the total
                    }
                }
            });

            // Update the values of the input fields with the calculated total
            if (total > 0) {
                $('#SoQty').val(total);
            }
            $('#SalesOrderId').val(soid);
            $('#reqdate').val(reqdate);
            $('#PlanWoQty').val(total);
        }
        // Calculate the initial total when the modal is first shown
        updateTotalQty();

        checkboxes.forEach(checkbox => {
            // Remove any existing event listeners to avoid duplication
            checkbox.removeEventListener('change', updateTotalQty);
            checkbox.addEventListener('change', updateTotalQty);
        });

    });
    $('#popup1').on('hidden.bs.modal', function (event) {
        loadWO();
    });
    $("#updateWO").on("click", function () {
        var planwoqty = $('#PlanWoQty').val();
        var balqtytomanufacture = $('#BalQty').val();
        var wonumber = $('#woNumber').text();
        var ppid = $('#p1ppid').val();
        var woid = $('#WOID').val();
        var soid = $('#SalesOrderId').val();
        var partid = $('#PartId').val();
        var WoComplDate = new Date(Date.parse($('#WoComplDate').val()));
        var formattedDate = WoComplDate.toISOString();
        var routingid = $("#routing").val();
        var makefromid = $("#ddlmakefrompopup1").val();
        var startingOpNo = $("#StartingOpNo").val();
        var endingOpNo = $("#EndingOpNo").val();
        var soqty = $('#SoQty').val();
        //var partid = $('#PartId').val();
        var parttype = $('#PartType').val();
        var reqdate = $('#reqdate').val();
        var status = $('#woStatus').val();
        var selectedData = {};
        var rstDt = new Date(Date.parse($('#p1planComplDate').val()));
        const restrictDt = new Date(rstDt);
        var leastReqDate = null;

        $("#multipleSO tbody tr").each(function () {
            var reqDateStr = $(this).find("td:eq(6)").text().trim();

            if (reqDateStr) {
                var reqDate = new Date(reqDateStr);

                if (!leastReqDate || reqDate < leastReqDate) {
                    leastReqDate = reqDate;
                }
            }
        });

        if (leastReqDate) {
            var maxDate = leastReqDate.getFullYear() + '-' +
                String(leastReqDate.getMonth() + 1).padStart(2, '0') + '-' +
                String(leastReqDate.getDate()).padStart(2, '0');

            $('#WoComplDate').attr('max', maxDate);

            var selectedDate = $('#WoComplDate').val();

            if (selectedDate) {
                var selectedWODate = new Date(selectedDate);

                // Compare dates without time
                selectedWODate.setHours(0, 0, 0, 0);
                leastReqDate.setHours(0, 0, 0, 0);

                if (selectedWODate > leastReqDate) {
                    alert("WO Completion Date cannot be later than the earliest SO Required Date.");
                    $('#WoComplDate').val(maxDate);
                    return false;
                }
            }
        }
        if (planwoqty < balqtytomanufacture) {
            alert("Plan WO Qnty should be Greater than Or Equal To Bal Qty to Manufacture");
            $('#PlanWoQty').val(balqtytomanufacture);
            return false;
        }

        //if (WoComplDate < restrictDt) {
        //    alert("Please Don't Enter The Previous Completion Date.");
        //    $('#WoComplDate').val(""); // Clear the invalid date
        //    return false; // Prevent further processing if date is invalid
        //}
        //if (planwoqty < soqty) {
        //    alert("Plan WO Qnty Should Be Greater Than Or Equal To Sales Order Qnty");
        //    return false;
        //}
        //else {
            if (planwoqty > 0) {
                var rowData = {
                    productionPlanId: parseInt(ppid),
                    planWOQnty: parseInt(planwoqty),
                    planCompletionDate: formattedDate,
                    routingId: parseInt(routingid),
                    startingOpNo: parseInt(startingOpNo),
                    endingOpNo: parseInt(endingOpNo),
                    input_Part_No: parseInt(makefromid)
                    
                };

                selectedData = rowData;


                api.post("/WorkOrder/ProductionPlanPostassembly", rowData).then((data) => {
                  
                    $("#btnPop1Close").click();
                    loadWO();
                }).catch((error) => {
                    AppUtil.HandleError("WOForm", error);
                    //console.log(error);
                });
            } else {
                alert("Please Select atleast one!");
            }
        //}

    });

    $('#popup2').on('hidden.bs.modal', function (event) {
        var tablebody = $("#MulitpleWOs tbody");
        $(tablebody).html("");
        var $modal = $(this);
        //setTimeout(function () {
        $modal.find('input[type=radio][name=radioWO]').unbind('change');
        $modal.find('input[type=radio][name=equalwo]').unbind('change');
        $modal.find('button[id=MultipleWo]').unbind('click');
        $('input[type=radio][name=radioWO]').prop('checked', false);
        $('input[type=radio][name=equalwo]').prop('checked', false);
        $('#p2WOid').val('');
        $('#p2SalesOrderId').val('');
        $('#p2PartId').val('');
        $('#dispatchDate').val('');
        $('#equaldiv').hide();
        loadWO();
        noofWOCreation = [];
        //console.log(noofWOCreation);
        //}, 100);
    });

    $('#popup2').on('shown.bs.modal', function (event) {

        $("#MultipleWo").prop('disabled', false);
        var planwoqty = $('#p2totalSoQty').val();
        var wonumber = $('#p2WoNumber').text();
        var ppid = $('#p2ppid').val();
        var woid = $('#p2WOid').val();
        var soid = $('#p2SalesOrderId').val();
        var partid = $('#p2PartId').val();
        var parttype = $('#p2PartType').val();
        var wostatus = $('#p2Status').val();
        var WoComplDate = new Date(Date.parse($('#p2PlanComplDate').text()));
        var Compldt = $('#p2PlanComplDate').text();
        var partNo = $('#p2PartNo').text();
        var formattedDate = WoComplDate.toISOString();
        var requestInProgress = false;
        let totalQuantity = 0;
        
        var balsoqnty = $('#p2BalQty').val();
        var qntyOnhand = $('#p2QtyOnHand').val();
        var balmanuf = planwoqty - qntyOnhand;
        $('#p2BaltoManuf').val(balmanuf);
        var sonumber = "";

        api.get("/WorkOrder/GetSoNumber?soid=" + soid).then(async (data) => {
            //console.log(data);
            sonumber = await data.soNumber;
            $('#p2soNumber').text(sonumber);
        });

        //document.querySelectorAll('#MulitpleWOs tbody tr').forEach(row => {
        //    const quantity = parseInt(row.cells[1].textContent);
        //    if (!isNaN(quantity)) {
        //        totalQuantity += quantity;
        //    }
        //});
        $('#popup2Sum').val(planwoqty);



        $('input[type=radio][name=radioWO]').change(function () {
            if (this.value == "1") {
                $('#equaldiv').hide();
            } else if (this.value == "2") {
                $('#equaldiv').show();
            } else if (this.value == "3") {
                $('#equaldiv').hide();
                $('#popup3ManualMultiple').modal('show');
                $("#p3MsoNumber").text(sonumber);
                $("#ManualpartNo").text(partNo);
                $("#ManualwoCompletedBy").text(Compldt);
                $("#ManualTotalSoQty").val(planwoqty);
                $("#ManualPlanWoQty").val(planwoqty);
                $("#Manualppid").val(ppid);
                $("#Manualwoid").val(woid);
                $("#Manualsoid").val(soid);
                $("#ManualpartId").val(partid);
                $("#ManualpartType").val(parttype);
                $("#ManualWoNumber").val(wonumber);
                $("#ManualStatus").val(wostatus);
                $('#ManualBalSoQty').val(balsoqnty);
                $('#ManualQtyOnHand').val(qntyOnhand);
            } else {
                $('#equaldiv').hide();
            }
        });

        $('input[type=radio][name=equalwo]').change(function () {
            //event.stopImmediatePropagation();
            event.stopPropagation();
            if (this.value == "1") {
                var dispatchDateInput = $('#dispatchDate');
                var dispatchDate = new Date(dispatchDateInput.val()); // assuming dispatchDate is an input field
                var completedDateElement = $('#p2PlanComplDate').text();
                var completedDate = new Date(completedDateElement.replace(/-/g, '/')); // assuming completedDate is an input field
                var maxDate = new Date(completedDate); // Set the particular date here
                var today = new Date();

                if (dispatchDate > maxDate || dispatchDate < today) {
                    alert("Please select the Dispatch Date between Todays Date and Completed By Date");
                    return false;
                }
                var dateDiff = Math.abs(completedDate - dispatchDate); // calculate the absolute difference in milliseconds
                var daysDiff = Math.ceil(dateDiff / (1000 * 3600 * 24)); // convert to days
                if (isNaN(dispatchDate.getTime())) {
                    alert("Please Select Date.");
                    $(this).prop('checked', false);
                }
                if (daysDiff > 22) {
                    alert("The number of days between dispatch date and completed date must be lesser than 22 days.");
                    $(this).prop('checked', false); // uncheck the radio button
                }
                else {
                    var dispatchDateIso = dispatchDate.toISOString();
                    var completedDateIso = completedDate.toISOString();
                    var disoption = "Daily";
                    api.get("/WorkOrder/CalculateWOQuantity?dispatchStartDate=" + dispatchDateIso + "&soCompletionDate=" + completedDateIso + "&balanceToManufacture=" + planwoqty + "&dispatchOption=" + disoption).then((data) => {
                        //console.log(data);
                        noofWOCreation.push(...data);
                    });
                }
            } else if (this.value == "2") {
                var dispatchDateInput = $('#dispatchDate');
                var dispatchDate = new Date(dispatchDateInput.val()); // assuming dispatchDate is an input field
                var completedDateElement = $('#p2PlanComplDate').text();
                var completedDate = new Date(completedDateElement.replace(/-/g, '/')); // assuming completedDate is an input field
                var maxDate = new Date(completedDate); // Set the particular date here
                var today = new Date();

                if (dispatchDate > maxDate || dispatchDate < today) {
                    alert("Please select the Dispatch Date between Todays Date and Completed By Date");
                    return false;
                }
                if (isNaN(dispatchDate.getTime())) {
                    alert("Please Select Date.");
                    $(this).prop('checked', false);
                }
                var dateDiff = Math.abs(completedDate - dispatchDate); // calculate the absolute difference in milliseconds
                var daysDiff = Math.ceil(dateDiff / (1000 * 3600 * 24)); // convert to days
                if (daysDiff <= 22) {
                    alert("The number of days between dispatch date and completed date must be greater than 22 days.");
                    $(this).prop('checked', false); // uncheck the radio button
                }
                else {
                    var dispatchDateIso = dispatchDate.toISOString();
                    var completedDateIso = completedDate.toISOString();
                    var disoption = "Weekly";
                    api.get("/WorkOrder/CalculateWOQuantity?dispatchStartDate=" + dispatchDateIso + "&soCompletionDate=" + completedDateIso + "&balanceToManufacture=" + planwoqty + "&dispatchOption=" + disoption).then((data) => {
                        //console.log(data);
                        noofWOCreation.push(...data);
                    });
                }
            } else if (this.value == "3") {
                var dispatchDateInput = $('#dispatchDate');
                var dispatchDate = new Date(dispatchDateInput.val()); // assuming dispatchDate is an input field
                var completedDateElement = $('#p2PlanComplDate').text();
                var completedDate = new Date(completedDateElement.replace(/-/g, '/')); // assuming completedDate is an input field
                var maxDate = new Date(completedDate); // Set the particular date here
                var today = new Date();

                if (dispatchDate > maxDate || dispatchDate < today) {
                    alert("Please select the Dispatch Date between Todays Date and Completed By Date");
                    return false;
                }
                if (isNaN(dispatchDate.getTime())) {
                    alert("Please Select Date.");
                    $(this).prop('checked', false);
                }
                var dateDiff = Math.abs(completedDate - dispatchDate); // calculate the absolute difference in milliseconds
                var daysDiff = Math.ceil(dateDiff / (1000 * 3600 * 24)); // convert to days
                if (daysDiff <= 95) {
                    alert("The number of days between dispatch date and completed date must be greater than 95days.");
                    $(this).prop('checked', false); // uncheck the radio button
                }
                else {
                    var dispatchDateIso = dispatchDate.toISOString();
                    var completedDateIso = completedDate.toISOString();
                    var disoption = "Monthly";
                    api.get("/WorkOrder/CalculateWOQuantity?dispatchStartDate=" + dispatchDateIso + "&soCompletionDate=" + completedDateIso + "&balanceToManufacture=" + planwoqty + "&dispatchOption=" + disoption).then((data) => {
                        //console.log(data);
                        noofWOCreation.push(...data);
                    });
                }

            } else {

            }
        });

        $("#MultipleWo").on("click", function () {
            //if (requestInProgress) return;
            //requestInProgress = true;
            noofWOCreation.forEach((wo) => {
                wo.parentWoId = parseInt(woid);
                wo.partId = parseInt(partid);
                wo.salesOrderId = parseInt(soid);
                wo.reloadOption = "EQD";
            });
            var tdata = [];
            if (noofWOCreation.length > 1) {
                $.ajax({
                    type: "POST",
                    url: '/WorkOrder/MultipleProductionWOPost',
                    contentType: "application/json; charset=utf-8",
                    headers: { 'Content-Type': 'application/json' },
                    data: JSON.stringify(noofWOCreation),
                    dataType: "json",
                    success: function (result) {
                        //console.log(result);
                        tdata.push(...result);
                        var tablebody = $("#MulitpleWOs tbody");
                        $(tablebody).html("");//empty tbody

                        for (i = 0; i < tdata.length; i++) {
                            $(tablebody).append(AppUtil.ProcessTemplateData("MultipleWoRow", tdata[i]));
                        }
                        var wosorel = [];
                        var wosomethod = {};
                        tdata.forEach(function (a, i) {
                            wosorel.push({
                                workOrderId: a.woid,
                                salesOrderId: a.salesOrderId
                            });
                        });
                        requestInProgress = false;
                        wosomethod = Object.values(wosorel);
                        //--
                        $.ajax({
                            type: "POST",
                            url: '/BusinessAquisition/PostReadForProdWoWaitList',
                            contentType: "application/json; charset=utf-8",
                            headers: { 'Content-Type': 'application/json' },
                            data: JSON.stringify(wosomethod),
                            dataType: "json",
                            success: function (result) {
                            }
                        });

                    }
                });
            }


        });
    });

    //$('#popup3').on('shown.bs.modal', function (event) {
    //    var relatedTarget = $(event.relatedTarget);
    //    var ppid = relatedTarget.data("ppid");
    //    var workOrderId = relatedTarget.data("workorderid");
    //    var salesOrderId = relatedTarget.data("salesorderid");
    //    var woNumber = relatedTarget.data("wonumber");
    //    var partNo = relatedTarget.data("partno");
    //    var planCompletionDateStr = relatedTarget.data("plancompletiondatestr");
    //    var partId = relatedTarget.data("partid");
    //    var partType = relatedTarget.data("parttype");
    //    var planWOQty = relatedTarget.data("calwoqty");
    //    var wostatus = relatedTarget.data("ptstatus");
    //    var reloadopt = relatedTarget.data("nreloadoption");
    //    var partno = $("#p2PartNo").text();
    //    var sonumber = $("#p2soNumber").text();
    //    $("#p3soNumber").text(sonumber);
    //    $("#p3partNo").text(partno);
    //    $("#woCompletedBy").text(planCompletionDateStr.split("-").reverse().join("-"));
    //    $("#singleTotalSoQty").val(planWOQty);
    //    $("#singlePlanWoQty").val(planWOQty);
    //    $("#p3ppid").val(ppid);
    //    $("#woid").val(workOrderId);
    //    $("#soid").val(salesOrderId);
    //    $("#partId").val(partId);
    //    $("#partType").val(partType);
    //    $("#p3Status").val(wostatus);
    //    $("#singleWoNumber").val(woNumber);
    //    $("#p3ReloadOption").val(reloadopt);
    //    $("#singleWoComplDt").val(planCompletionDateStr.split("-").reverse().join("-"));
    //    $("#singleBalSoQty").val(0);
    //    $("#singleQtyOnHand").val(0);
    //    $("#singleNoofWoReleased").val(0);
    //    $("#singleSumWoQnty").val(0);
    //    $("#singleBalWoQty").val(0);

    //    var balmanufqnty = planWOQty - 0;

    //    $("#singleBalToManuf").val(balmanufqnty);
    //    if (partType === 1) {
    //        api.getbulk("/WorkOrder/GetRoutings?manufPartId=" + partId).then((data) => {
    //            //console.log(data);
    //            const selectElement = $('#singleRouting');
    //            selectElement.prop("disabled", false);
    //            $.each(data, (index, item) => {
    //                selectElement.html("");
    //                selectElement.append(`<option value="0">--Select--</option>`);
    //                selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);
    //            });
    //        }).catch((error) => {
    //        });
    //        $('#singleStartOpNo').prop("disabled", false);
    //        $('#singleEndOpNo').prop("disabled", false);
    //    }
    //    else {
    //        const selectElement = $('#singleRouting');
    //        selectElement.html("");
    //        selectElement.prop("disabled", true);
    //        $('#singleStartOpNo').html("").prop("disabled", true);
    //        $('#singleEndOpNo').html("").prop("disabled", true);
    //    }



    //});

    $('#singleRouting').on('change', (e) => {
        const routeId = $(e.target).val();
        // make an API call to get data for select2 based on the selected studentId
        //api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
        //    //console.log(data);
        //    const selectElement = $('#singleStartOpNo');
        //    const selectEndOpNo = $('#singleEndOpNo');
        //    $.each(data, (index, item) => {
        //        selectElement.html("");
        //        selectElement.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
        //    });
        //    const reversedData = data.slice().reverse();
        //    selectEndOpNo.html('');
        //    $.each(reversedData, (index, item) => {
        //        selectEndOpNo.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
        //    });
        //}).catch((error) => {
        //    //console.error(error);
        //});

        api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
            //console.log(data);
            //const uniqueData = [...new Set(data.map(item => item.stepOperation))];
            const uniqueData = data.filter((item, index, self) =>
                self.findIndex((t) => t.stepOperation === item.stepOperation) === index
            );
            const selectElement = $('#singleStartOpNo');
            const selectEndOpNo = $('#singleEndOpNo');
            selectElement.html("");
            $.each(uniqueData, (index, item) => {
                selectElement.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
            });
            const reversedData = uniqueData.slice().reverse();
            selectEndOpNo.html('');
            $.each(reversedData, (index, item) => {
                selectEndOpNo.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
            });
        }).catch((error) => {
            console.error(error);
        });
        api.getbulk("/WorkOrder/GetRoutingById?routingId=" + routeId)
            .then((routing) => {



                const mkPartId = routing.mkPartId;



                if (mkPartId) {



                    $('#ddlmakefrompopup3')
                        .val(mkPartId)
                        .trigger('change');

                }
                else {

                    console.log("MkPartId is empty");

                    $('#ddlmakefrompopup3').val("");

                }

            })
            .catch((error) => {

                console.error("GetRoutingById Error:", error);

                $('#ddlmakefrompopup3').val("");

            });
    });

    $("#singleSaveWo").on("click", function () {
        var ppid = parseInt($("#p3ppid").val());
        var woid = parseInt($("#woid").val());
        var soid = parseInt($("#soid").val());
        var partid = parseInt($("#partId").val());
        var soqty = parseInt($("#singleTotalSoQty").val());
        var parttype = parseInt($("#partType").val());
        var planWoQty = parseInt($("#singlePlanWoQty").val());
        var wonumber = $("#singleWoNumber").val();
        var WoComplDate = new Date(Date.parse($('#singleWoComplDt').val()));
        var formattedDate = WoComplDate.toISOString();
        var routingid = $("#singleRouting").val();
        var startingOpNo = $("#singleStartOpNo").val();
        var endingOpNo = $("#singleEndOpNo").val();
        var status = parseInt($("#p3Status").val());
        var reloadOption = $("#p3ReloadOption").val();
       // var rstDt = new Date(Date.parse($('#p3woCompletedBy').text()));
       // const restrictDt = new Date(rstDt);
        const woCompletedByText = $('#p3woCompletedBy').text().trim();
        const soCompletionDate = new Date(woCompletedByText);

        // Compare dates without time
        WoComplDate.setHours(0, 0, 0, 0);
        soCompletionDate.setHours(0, 0, 0, 0);

        if (isNaN(WoComplDate.getTime())) {
            alert("Please Enter the WO Compl Date.");
            return false;
        }
        else if (WoComplDate > soCompletionDate) {
            alert("WO Completion Date cannot be later than SO Completion Date.");

            $('#singleWoComplDt').val(woCompletedByText);
            return false;
        }
        else {
            formattedDate = WoComplDate.toISOString();
        }
        var balqtytomanufacture = parseInt($("#singleBalToManuf").val());

        if (planWoQty < balqtytomanufacture) {
            alert("Plan WO Qnty should be Greater than Or Equal To Bal Qty to Manufacture");
            $('#singlePlanWoQty').val(balqtytomanufacture);
            return false;
        }
        //if (isNaN(WoComplDate.getTime())) {
        //    alert("Please Enter the WO Compl Date.");
        //    return false;
        //    // or display an error message to the user
        //} else if (WoComplDate < restrictDt) {
        //    alert("Wo Complition Date Should Be Greater Than Current Complition Date");
        //    return false;
        //    // or display an error message to the user
        //}
        //else {
        //    formattedDate = WoComplDate.toISOString();
        //}

        //if (planWoQty < soqty) {
        //    alert("Plan Wo Qnty Should be Greater or Equal to Total So Qnty.");
        //    return false;
        //}

        var rowData = {
            productionPlanId: parseInt(ppid),
            planWOQnty: parseInt(planWoQty),
            planCompletionDate: formattedDate,
            routingId: parseInt(routingid),
            startingOpNo: parseInt(startingOpNo),
            endingOpNo: parseInt(endingOpNo)
            
        };

        api.post("/WorkOrder/ProductionPlanPostassembly", rowData).then((data) => {
            //console.log(data);
            loadWO();
            $('#popup3').modal('hide');
            
        }).catch((error) => {
        });

    });


    $('#popup3ManualMultiple').on('shown.bs.modal', function (event) {
        var totalsoqnty = $('#ManualTotalSoQty').val();
        var balSoqnty = $('#ManualBalSoQty').val();
        var QntyOnhand = $('#ManualQtyOnHand').val();
        var balmanuf = totalsoqnty - QntyOnhand;
        $('#ManualBalToManuf').val(balmanuf);
        $('#ManualNoofWoReleased').val(0);
        $('#ManualSumWoQnty').val(0);
        $('#ManualBalWoQty').val(0);
    });

    $('#popup3ManualMultiple').on('hidden.bs.modal', function (event) {
        var $modal = $(this);
        //$modal.find('button[id=ManualSaveWo]').unbind('click');
    });

    $("#ManualSaveWo").on("click", function () {
        var ppid = parseInt($("#Manualppid").val());
        var woid = parseInt($("#Manualwoid").val());
        var soid = parseInt($("#Manualsoid").val());
        var partid = parseInt($("#ManualpartId").val());
        var parttype = parseInt($("#ManualpartType").val());
        var wostatus = parseInt($("#ManualStatus").val());
        var soqty = parseInt($("#ManualTotalSoQty").val());
        var planWoQty = parseInt($("#ManualPlanWoQty").val());
        var wonumber = $("#ManualWoNumber").val();
        var WoComplDate = new Date(Date.parse($('#ManualWoComplDt').val()));
        var formattedDate;
        var routingid = $("#ManualRouting").val();
        var startingOpNo = $("#ManualStartOpNo").val();
        var endingOpNo = $("#ManualEndOpNo").val();
        var resultData = [];
        var rstDt = new Date(Date.parse($('#ManualwoCompletedBy').text()));
        const restrictDt = new Date(rstDt);
        if (isNaN(WoComplDate.getTime())) {
            alert("Please Enter the WO Compl Date.");
            return false;
            // or display an error message to the user
        }
        if (WoComplDate < restrictDt) {
            alert("Wo Completion Date Should Be Greater Than Current Completion Date");
            return false;
            // or display an error message to the user
        } else {
            formattedDate = WoComplDate.toISOString();
        }

        if (planWoQty < soqty) {
            alert("Plan Wo Qnty Should Be Greater Or Equal To So Total So Qnty.");
            return false;
        }
        
        var rowData = {
            productionPlanId: parseInt(ppid),
            woid: parseInt(woid),
            salesOrderId: parseInt(soid),
            wonumber: wonumber,
            partId: parseInt(partid),
            partType: parseInt(parttype),
            parentlevel: '',
            calcWOQty: parseInt(planWoQty),
            planCompletionDate: formattedDate,
            routingId: parseInt(routingid),
            startingOpNo: parseInt(startingOpNo),
            endingOpNo: parseInt(endingOpNo),
            status: parseInt(wostatus),
            reloadOption: "Manual"
        };

        api.post("/WorkOrder/ProductionPlanPost", rowData).then((data) => {
            //console.log(data);
            resultData.push(...data);
            $('#popup3ManualMultiple').modal('hide');
            var tablebody = $("#MulitpleWOs tbody");
            $(tablebody).html("");//empty tbody

            for (i = 0; i < resultData.length; i++) {
                $(tablebody).append(AppUtil.ProcessTemplateData("MultipleWoRow", resultData[i]));
            }
        }).catch((error) => {
        });

    });

    $("#NewWoPopupBtn").on("click", function () {
        var planwoqty = $('#p2totalSoQty').val();
        var sonumber = $('#p2soNumber').text();
        var wonumber = $('#p2WoNumber').text();
        var ppid = $('#p2ppid').val();
        var woid = $('#p2WOid').val();
        var soid = $('#p2SalesOrderId').val();
        var partid = $('#p2PartId').val();
        var parttype = $('#p2PartType').val();
        var wostatus = $('#p2Status').val();
        var WoComplDate = new Date(Date.parse($('#p2PlanComplDate').text()));
        var Compldt = $('#p2PlanComplDate').text();
        var partNo = $('#p2PartNo').text();
        var formattedDate = WoComplDate.toISOString();
        var balsoqnty = $('#p2BalQty').val();
        var qntyOnhand = $('#p2QtyOnHand').val();

        $('#popup3NewWo').modal('show');
        $("#p2NsoNumber").text(sonumber);
        $("#NewpartNo").text(partNo);
        $("#NewwoCompletedBy").text(Compldt);
        $("#NewTotalSoQty").val(planwoqty);
        $("#NewPlanWoQty").val(planwoqty);
        $("#Newppid").val(ppid);
        $("#Newwoid").val(woid);
        $("#Newsoid").val(soid);
        $("#NewpartId").val(partid);
        $("#NewpartType").val(parttype);
        $("#NewWoStatus").val(wostatus);
        $("#NewWoNumber").val(wonumber);
        $("#NewBalSoQty").val(balsoqnty);
        $("#NewQtyOnHand").val(qntyOnhand);
        $("#NewWoComplDt").val(Compldt.split("-").join("-"));

    });

    $("#NewSaveWo").on("click", function () {
        var ppid = parseInt($("#Newppid").val());
        var woid = parseInt($("#Newwoid").val());
        var soid = parseInt($("#Newsoid").val());
        var partid = parseInt($("#NewpartId").val());
        var parttype = parseInt($("#NewpartType").val());
        var wostatus = parseInt($("#NewWoStatus").val());
        var planWoQty = parseInt($("#NewPlanWoQty").val());
        var soqty = parseInt($("#NewTotalSoQty").val());
        var wonumber = $("#NewWoNumber").val();
        var WoComplDate = new Date(Date.parse($('#NewWoComplDt').val()));
        var formattedDate;
        var routingid = $("#NewRouting").val();
        var startingOpNo = $("#NewStartOpNo").val();
        var endingOpNo = $("#NewEndOpNo").val();
        var resultData = [];
        var rstDt = new Date(Date.parse($('#NewwoCompletedBy').text()));
        const restrictDt = new Date(rstDt);
        if (planWoQty < soqty) {
            alert("Plan Wo Qnty Should Be Greater Or Equal To So Total So Qnty.");
            return false;
        }
        if (WoComplDate < restrictDt) {
            alert("Wo Completion Date Should Be Greater Than Current Completion Date");
            return false;
            // or display an error message to the user
        } else {
            formattedDate = WoComplDate.toISOString();
        }
        var rowData = {
            productionPlanId: parseInt(ppid),
            woid: parseInt(woid),
            salesOrderId: parseInt(soid),
            wonumber: wonumber,
            partId: parseInt(partid),
            partType: parseInt(parttype),
            parentlevel: '',
            calcWOQty: parseInt(planWoQty),
            planCompletionDate: formattedDate,
            reloadOption: "New",
            routingId: parseInt(routingid),
            startingOpNo: parseInt(startingOpNo),
            endingOpNo: parseInt(endingOpNo),
            status: parseInt(wostatus)
        };

        api.post("/WorkOrder/ProductionPlanPost", rowData).then((data) => {
            //console.log(data);
            resultData.push(...data);
            $('#popup3NewWo').modal('hide');
            var tablebody = $("#MulitpleWOs tbody");
            $(tablebody).html("");//empty tbody

            for (i = 0; i < resultData.length; i++) {
                $(tablebody).append(AppUtil.ProcessTemplateData("MultipleWoRow", resultData[i]));
            }
        }).catch((error) => {
        });

    });

    $('#popup3NewWo').on('shown.bs.modal', function (event) {
        var totalsoqnty = $("#NewTotalSoQty").val();
        var balsoq = $("#NewBalSoQty").val();
        var qntonhand = $("#NewQtyOnHand").val();
        var balmanuf = totalsoqnty - balsoq;
        $('#NewBalToManuf').val(balmanuf);
        $('#NewNoofWoReleased').val(0);
        $('#NewSumWoQnty').val(0);
        $('#NewBalWoQty').val(0);

    });

    $('#popup4').on('hidden.bs.modal', function (event) {
        var $modal = $(this);
        $modal.find('input[type=radio][name=popup4Radiobtn]').unbind('change');
        $modal.find('button[id=popup4SaveWo]').unbind('click');
        $('input[type=radio][name=popup4Radiobtn]').prop('checked', false);
        var tablebody = $("#Popup4Grid tbody");
        $(tablebody).html("");
        loadWO();
    });
    $('#popup6').on('hidden.bs.modal', function (event) {
        var $modal = $(this);
        $modal.find('input[type=radio][name=popup6Radiobtn]').unbind('change');
        $modal.find('button[id=popup6CreateWO]').unbind('click');
        $('input[type=radio][name=popup6Radiobtn]').prop('checked', false);
        var tablebody = $("#Popup6Grid tbody");
        $(tablebody).html("");
        loadWO();
    });
    $('#popup4').on('shown.bs.modal', function (event) {
        var showpopup5 = false;
        var planwoqty = $('#popup4CalcWoQnty').val();
        var qntyOnhand = $('#popup4QntyOnHanf').val();
        var wonumber = $('#popup4WoNumber').text();
        var ppid = $('#popup4ppid').val();
        var woid = $('#popup4woid').val();
        var soid = $('#popup4soid').val();
        var partid = $('#popup4partId').val();
        var parttype = parseInt($('#popup4partType').val());
        var wostatus = $('#popup4Status').val();
        var WoComplDate = $('#popup4WoComplDt').val();
        var SoComplDate = $('#popup4socompletiondate').val();
        //var Compldt = $('#p2PlanComplDate').text();
        var partNo = $('#popup4PartNo').text();
        //var formattedDate = WoComplDate.toISOString();  popup4BalQnty
        var balmaf = planwoqty - qntyOnhand;
        //$('#popup4BalQnty').val(balmaf);
        //$('#popup4PlanWoQnty').val(balmaf);
        var splitwos = [];
        $('input[type=radio][name=popup4Radiobtn]').change(function () {
            if (this.value == "1") {
                showpopup5 = true;
            } else if (this.value == "2") {
                showpopup5 = false;
            } else {
                showpopup5 = false;
            }
        });
        $("#popup4SaveWo").on("click", function () {
            if (showpopup5) {
                $('#popup5').modal('show');
                $("#pup5PatNo").text(partNo);
                //$("#popup5WoComplDtField").val(WoComplDate);
                $("#popup5CalcWoQnty").val(planwoqty);
                $("#popup5PlanWoQntyField").val(planwoqty);
                var formattedDate = WoComplDate.split("-").reverse().join("/");
                document.getElementById('popup5WoComplDtField').value = WoComplDate;
                //$("#ManualPlanWoQty").val(planwoqty);
                $('#P5DivRouting').show();
                $("#popup5ppid").val(ppid);
                $("#popup5woid").val(woid);
                $("#popup5soid").val(soid);
                $("#popup5popupId").val(4);
                $("#popup5partId").val(partid);
                $("#popup5partType").val(parttype);
                $("#popup5WoNumber").text(wonumber);
                $("#popup5WoNumberField").val(wonumber);
                $("#popup5WoComplDt").val(WoComplDate);
                $("#popup5Status").val(wostatus);
                $("#popup5QntyOnHand").val(qntyOnhand);
                $("#popup5BalQnty").val(balmaf);
                $("#popup5PlanWoQnty").val(balmaf);
                if (parttype === 1) {

                    $("#P5DivRouting").show().addClass("row");
                    
                    api.getbulk(
                        "/WorkOrder/GetRoutings?manufPartId=" +
                        parseInt(partid)
                    ).then((data) => {

                        const selectElement = $('#popup5Routing');

                        selectElement.prop("disabled", false);
                        selectElement.html("");

                        if (data.length === 1) {

                            $('#popup5Routing').prop('readonly', true);
                            $('#popup5Routing').css('pointer-events', 'none');

                            $.each(data, function (index, item) {

                                selectElement.append(
                                    `<option value="${item.routingId}">
                            ${item.routingName}
                         </option>`
                                );

                            });

                            var routeId = $('#popup5Routing').val();

                            $('#popup5StartingOp').prop('readonly', true);
                            $('#popup5StartingOp').css('pointer-events', 'none');

                            $('#popup5EndingOp').prop('readonly', true);
                            $('#popup5EndingOp').css('pointer-events', 'none');

                            api.getbulk(
                                "/WorkOrder/RoutingSteps?routingId=" + routeId
                            ).then((steps) => {

                                const startddl = $('#popup5StartingOp');
                                const endddl = $('#popup5EndingOp');

                                startddl.html("");
                                endddl.html("");

                                $.each(steps, function (index, item) {

                                    startddl.append(
                                        `<option value="${item.stepId}">
                                ${item.stepNumber}
                             </option>`
                                    );

                                });

                                const reversed = steps.slice().reverse();

                                $.each(reversed, function (index, item) {

                                    endddl.append(
                                        `<option value="${item.stepId}">
                                ${item.stepNumber}
                             </option>`
                                    );

                                });

                               
                            });

                        }
                        else {

                            selectElement.append(
                                `<option value="0">--Select--</option>`
                            );

                            $.each(data, function (index, item) {

                                selectElement.append(
                                    `<option value="${item.routingId}">
                            ${item.routingName}
                         </option>`
                                );

                            });

                            // Select saved routing


                        }

                    });

                    $('#popup5StartingOp').prop("disabled", false);
                    $('#popup5EndingOp').prop("disabled", false);

                    //====================================
                    // Make From
                    //====================================

                    $("#ddlMakeFromPopup5").empty();

                    api.get(
                        "/masters/SortedMPMakeFromListeditwo?partId=" +
                        partid
                    )
                        .then((data) => {

                            const uniqueMPF =
                                [...new Set(data.map(x => x.mpPartId))]
                                    .map(id => data.find(x => x.mpPartId === id));

                            $("#ddlMakeFromPopup5").append(
                                "<option value=''>-- Select Make From --</option>"
                            );

                            uniqueMPF.forEach(function (mpm) {

                                $("#ddlMakeFromPopup5").append(
                                    "<option value='" + mpm.mpPartId + "'>" +
                                    mpm.inputPartNo +
                                    " / " +
                                    mpm.mfDescription +
                                    "</option>"
                                );

                            });

                            if (uniqueMPF.length === 1) {

                                $("#ddlMakeFromPopup5")
                                    .val(uniqueMPF[0].mpPartId)
                                    .prop("disabled", true);
                            }
                            else {

                                $("#ddlMakeFromPopup5")
                                    .prop("disabled", true);
                            }
                            //$('#singleRouting')
                            //    .val(wo.routingId)
                            //    .trigger('change');

                            setTimeout(function () {

                                //$('#singleStartOpNo').val(wo.startingOpNo);
                                //$('#singleEndOpNo').val(wo.endingOpNo);

                            }, 1500);
                        });

                }
                else {

                    $("#P5DivRouting").hide();

                  

                    $('#popup5Routing')
                        .html("")
                        .prop("disabled", true);

                    $('#popup5StartingOp')
                        .html("")
                        .prop("disabled", true);

                    $('#popup5EndingOp')
                        .html("")
                        .prop("disabled", true);
                }
            }
            else {
                var qnty = parseInt(planwoqty);
                var splitnumber = parseInt(document.getElementById("numbersplitwo").value);
                //var soDt = new Date(Date.parse(SoComplDate.split("-").reverse().join("/")));
                //var initialDt = new Date(Date.parse(WoComplDate.split("-").reverse().join("/")));
                var initialDt = new Date(WoComplDate);
                var soDt = new Date(SoComplDate);
                console.log("WoComplDate:", WoComplDate);
                console.log("SoComplDate:", SoComplDate);

                console.log("initialDt:", initialDt);
                console.log("soDt:", soDt);
                api.get("/WorkOrder/SplitWo?woidstr=" + woid + "&initialDate=" + initialDt.toISOString() + "&numDays=" + splitnumber + "&quantity=" + qnty + "&salersorderId=" + soid + "&partId=" + partid + "&partType=" + parttype + "&soDt=" + soDt.toISOString()).then((data) => {
                    //console.log(data);
                    splitwos.push(...data);
                    if (splitwos.length > 1) {
                        $("#popup4SplitParentWOId").val(woid);

                        $("#popup4RecombineDiv").show();

                        $("#popup4RecombineWO").prop("checked", false);
                        //var formattedDt = new Date(Date.parse(WoComplDate.split("-").reverse().join("/")));
                        var formattedDt = new Date(WoComplDate);
                        var inactiveppwo = {
                            productionPlanId: parseInt(ppid),
                            //woId: parseInt(woid),
                            salesOrderId: parseInt(soid),
                            wonumber: wonumber,
                            partId: parseInt(partid),
                            partType: parseInt(parttype),
                            parentlevel: '',
                            calcWOQty: parseInt(qnty),
                            planCompletionDate: formattedDt.toISOString(),
                            soComplDate: soDt.toISOString(),
                            routingId: parseInt(0),
                            startingOpNo: parseInt(0),
                            endingOpNo: parseInt(0),
                            reloadOption: "inactive",
                            status: parseInt(0),
                            active: 2,
                            for_Ref: 'Y'
                        };

                        api.post("/WorkOrder/ProductionPlanPost", inactiveppwo).then((data) => {
                            //console.log(data);
                        }).catch((error) => {
                        });
                    }
                    else {
                        $("#popup4RecombineDiv").hide();
                    }
                    loadWO();
                    var splitSumQty = 0;
                    var tablebody = $("#Popup4Grid tbody");
                    $(tablebody).html("");//empty tbody

                    for (i = 0; i < splitwos.length; i++) {
                        splitSumQty += Number(splitwos[i].calcWOQty || 0);
                        $(tablebody).append(AppUtil.ProcessTemplateData("Popup4GridRow", splitwos[i]));
                    }
                    $("#popup4SplitSumQty").val(splitSumQty);
                    $('input[name="popup4Radiobtn"]').prop('disabled', true);

                    $('#numbersplitwo').prop('disabled', true);

                    $('#popup4SaveWo').prop('disabled', true);

                    
                });
                $('#popup4RecombineWO').off('change');

                $('#popup4RecombineWO').on('change', function () {

                    if ($(this).is(':checked')) {

                        var parentWOId =
                            $('#popup4SplitParentWOId').val();

                        if (!confirm(
                            'Recombine all split WOs into a single WO?'
                        )) {
                            $(this).prop('checked', false);
                            return;
                        }

                        api.post('/WorkOrder/RecombineSplitWO?parentWOId=' + parentWOId)
                            .then((data) => {

                                alert('WO recombined successfully');
                                var tablebody = $("#Popup6Grid tbody");
                                $(tablebody).html("");//empty tbody
                                $('#popup4RecombineDiv').hide();
                                $('#popup4').modal('hide');
                                $('input[name="popup4Radiobtn"]').prop('disabled', false);

                                $('#numbersplitwo').prop('disabled', false);
                                $("#popup4SplitSumQty").val(0);
                                $('#popup4SaveWo').prop('disabled', false);

                              
                                loadWO();

                            })
                            .catch((error) => {

                                console.error(error);

                            });
                    }

                });
               
            }
        });
    });
    $('#popup6').on('shown.bs.modal', function () {


        var showpopup5 = false;
        var calcwoqty = $('#popup6CalcWoQnty').val();
        var planwoqty = $('#popup6PlanWoQnty').val();
        var bal = $('#popup6BalQnty').val();
        var qntyOnhand = $('#popup6QntyOnHand').val();
        var wonumber = $('#popup6WoNumber').text();
        var ppid = $('#popup6ppid').val();
        var woid = $('#popup6woid').val();
        var soid = $('#popup6soid').val();
        var partid = $('#popup6partId').val();
        var parttype = parseInt($('#popup6partType').val());
        if (parttype === 1) {
            $('#popup6message').show();
        }
        else {
            $('#popup6message').hide();
        }
        var wostatus = $('#popup6Status').val();
        var WoComplDate = $('#popup6WoComplDt').val();
        var SoComplDate = $('#popup6socompletiondate').val();
        //var Compldt = $('#p2PlanComplDate').text();
        var partNo = $('#popup6PartNo').text();
        //var formattedDate = WoComplDate.toISOString();  popup4BalQnty
        var balmaf = planwoqty - qntyOnhand;
        $('#popup6BalQnty').val(balmaf);
        $('#popup6PlanWoQnty').val(balmaf);
        var splitwos = [];
        $('input[type=radio][name=popup6Radiobtn]').change(function () {
            if (this.value == "1") {
                showpopup5 = true;
            } else if (this.value == "2") {
                showpopup5 = false;
            } else {
                showpopup5 = false;
            }
        });




        var totalQty = parseFloat($('#popup6CalcWoQnty').val()) || 0;

        $('#popup6SumWo').val(0);
        $('#popup6SelectedBalQnty').val(totalQty);

        $('#popup6SelectAll').prop('checked', false);

        // Initially disable all checkboxes
        $('.popup6wochk').prop('checked', false);
        $('.popup6wochk').prop('disabled', true);

        function calculatePopup6Totals() {

            var selectedQty = 0;

            $('.popup6wochk:checked').each(function () {

                selectedQty += parseFloat($(this).data('qty')) || 0;

            });

            $('#popup6SumWo').val(selectedQty);
            $('#popup6SelectedBalQnty').val(totalQty - selectedQty);
        }

        // Enable selection after Update WO
        $('#popup6SaveWo').off('click.enableSelection');

        $('#popup6SaveWo').on('click.enableSelection', function () {

            $('.popup6wochk').prop('disabled', true);
            $('.popup6wochk').prop('checked', false);

            var firstChk = $('.popup6wochk').first();

            if (firstChk.length > 0) {
                firstChk.prop('disabled', false);
            }

            $('#popup6SumWo').val(0);
            $('#popup6SelectedBalQnty').val(totalQty);
        });

        // Sequential selection
        $(document).off('change.popup6', '.popup6wochk');

        $(document).on('change.popup6', '.popup6wochk', function () {

            var rows = $('.popup6wochk');

            rows.each(function (index) {

                if ($(this).is(':checked')) {

                    if (index + 1 < rows.length) {

                        $(rows[index + 1]).prop('disabled', false);

                    }
                }
                else {

                    for (var i = index + 1; i < rows.length; i++) {

                        $(rows[i]).prop('checked', false);
                        $(rows[i]).prop('disabled', true);
                    }
                }
            });

            calculatePopup6Totals();

        });

        // Select All
        $('#popup6SelectAll').off('change');

        $('#popup6SelectAll').on('change', function () {

            var checked = $(this).is(':checked');

            $('.popup6wochk').prop('disabled', false);
            $('.popup6wochk').prop('checked', checked);

            calculatePopup6Totals();

        });

        // Create WO validation
        $('#popup6CreateWO').off('click');

        $('#popup6CreateWO').on('click', function () {

           
            if (showpopup5) {
                $('#popup5').modal('show');
                $("#pup5PatNo").text(partNo);
                //$("#popup5WoComplDtField").val(WoComplDate);
                $("#popup5CalcWoQnty").val(calcwoqty);
                
                $("#popup5PlanWoQntyField").val(planwoqty);
                var formattedDate = WoComplDate.split("-").reverse().join("/");
                document.getElementById('popup5WoComplDtField').value = WoComplDate;
                //$("#ManualPlanWoQty").val(planwoqty);
                $('#P5DivRouting').show();
                $("#popup5ppid").val(ppid);
                $("#popup5woid").val(woid);
                $("#popup5popupId").val(6);
                $("#popup5soid").val(soid);
                $("#popup5partId").val(partid);
                $("#popup5partType").val(parttype);
                $("#popup5WoNumber").text(wonumber);
                $("#popup5WoNumberField").val(wonumber);
                $("#popup5WoComplDt").val(WoComplDate);
                $("#popup5Status").val(wostatus);
                $("#popup5QntyOnHand").val(qntyOnhand);
                $("#popup5BalQnty").val(balmaf);
                $("#popup5PlanWoQnty").val(balmaf);
                if (parttype === 1) {

                    $("#P5DivRouting").show().addClass("row");

                    api.getbulk(
                        "/WorkOrder/GetRoutings?manufPartId=" +
                        parseInt(partid)
                    ).then((data) => {

                        const selectElement = $('#popup5Routing');

                        selectElement.prop("disabled", false);
                        selectElement.html("");

                        if (data.length === 1) {

                            $('#popup5Routing').prop('readonly', true);
                            $('#popup5Routing').css('pointer-events', 'none');

                            $.each(data, function (index, item) {

                                selectElement.append(
                                    `<option value="${item.routingId}">
                            ${item.routingName}
                         </option>`
                                );

                            });

                            var routeId = $('#popup5Routing').val();

                            $('#popup5StartingOp').prop('readonly', true);
                            $('#popup5StartingOp').css('pointer-events', 'none');

                            $('#popup5EndingOp').prop('readonly', true);
                            $('#popup5EndingOp').css('pointer-events', 'none');

                            api.getbulk(
                                "/WorkOrder/RoutingSteps?routingId=" + routeId
                            ).then((steps) => {

                                const startddl = $('#popup5StartingOp');
                                const endddl = $('#popup5EndingOp');

                                startddl.html("");
                                endddl.html("");

                                $.each(steps, function (index, item) {

                                    startddl.append(
                                        `<option value="${item.stepId}">
                                ${item.stepNumber}
                             </option>`
                                    );

                                });

                                const reversed = steps.slice().reverse();

                                $.each(reversed, function (index, item) {

                                    endddl.append(
                                        `<option value="${item.stepId}">
                                ${item.stepNumber}
                             </option>`
                                    );

                                });

                               

                            });

                        }
                        else {

                            selectElement.append(
                                `<option value="0">--Select--</option>`
                            );

                            $.each(data, function (index, item) {

                                selectElement.append(
                                    `<option value="${item.routingId}">
                            ${item.routingName}
                         </option>`
                                );

                            });

                            // Select saved routing


                        }

                    });

                    $('#popup5StartingOp').prop("disabled", false);
                    $('#popup5EndingOp').prop("disabled", false);

                    //====================================
                    // Make From
                    //====================================

                    $("#ddlMakeFromPopup5").empty();

                    api.get(
                        "/masters/SortedMPMakeFromListeditwo?partId=" +
                        partid
                    )
                        .then((data) => {

                            const uniqueMPF =
                                [...new Set(data.map(x => x.mpPartId))]
                                    .map(id => data.find(x => x.mpPartId === id));

                            $("#ddlMakeFromPopup5").append(
                                "<option value=''>-- Select Make From --</option>"
                            );

                            uniqueMPF.forEach(function (mpm) {

                                $("#ddlMakeFromPopup5").append(
                                    "<option value='" + mpm.mpPartId + "'>" +
                                    mpm.inputPartNo +
                                    " / " +
                                    mpm.mfDescription +
                                    "</option>"
                                );

                            });

                            if (uniqueMPF.length === 1) {

                                $("#ddlMakeFromPopup5")
                                    .val(uniqueMPF[0].mpPartId)
                                    .prop("disabled", true);
                            }
                            else {

                                $("#ddlMakeFromPopup5")
                                    .prop("disabled", true);
                            }
                            //$('#singleRouting')
                            //    .val(wo.routingId)
                            //    .trigger('change');

                            setTimeout(function () {

                                //$('#singleStartOpNo').val(wo.startingOpNo);
                                //$('#singleEndOpNo').val(wo.endingOpNo);

                            }, 1500);
                        });

                }
                else {

                    $("#P5DivRouting").hide();



                    $('#popup5Routing')
                        .html("")
                        .prop("disabled", true);

                    $('#popup5StartingOp')
                        .html("")
                        .prop("disabled", true);

                    $('#popup5EndingOp')
                        .html("")
                        .prop("disabled", true);
                }
            }
            else {
                var rows = $('.popup6wochk');

                var foundUnchecked = false;
                var invalidSequence = false;

                rows.each(function () {

                    if (!$(this).is(':checked')) {

                        foundUnchecked = true;

                    }
                    else if (foundUnchecked) {

                        invalidSequence = true;
                    }
                });

                if (invalidSequence) {

                    alert('Work Orders must be selected sequentially.');

                    return;
                }

                var selectedIds = [];

                $('.popup6wochk:checked').each(function () {

                    selectedIds.push($(this).data('woid'));

                });

                if (selectedIds.length === 0) {

                    alert('Please select at least one WO.');

                    return;
                }

                console.log(selectedIds);
                var qnty = parseInt(planwoqty);
                var splitnumber = parseInt(document.getElementById("numbersplitwopopup6").value);
                //var soDt = new Date(Date.parse(SoComplDate.split("-").reverse().join("/")));
                //var initialDt = new Date(Date.parse(WoComplDate.split("-").reverse().join("/")));
                var initialDt = new Date(WoComplDate);
                var soDt = new Date(SoComplDate);
                console.log("WoComplDate:", WoComplDate);
                console.log("SoComplDate:", SoComplDate);

                console.log("initialDt:", initialDt);
                console.log("soDt:", soDt);
                api.get("/WorkOrder/SplitWo?woidstr=" + woid + "&initialDate=" + initialDt.toISOString() + "&numDays=" + splitnumber + "&quantity=" + qnty + "&salersorderId=" + soid + "&partId=" + partid + "&partType=" + parttype + "&soDt=" + soDt.toISOString()).then((data) => {
                    //console.log(data);
                    splitwos.push(...data);
                    if (splitwos.length > 1) {

                        $("#popup6SplitParentWOId").val(woid);

                        $("#popup6RecombineDiv").show();

                        $("#popup6RecombineWO").prop("checked", false);

                    }
                    else {

                        $("#popup6RecombineDiv").hide();

                    }
                    if (splitwos.length > 0) {
                        //var formattedDt = new Date(Date.parse(WoComplDate.split("-").reverse().join("/")));
                        var formattedDt = new Date(WoComplDate);
                        var inactiveppwo = {
                            productionPlanId: parseInt(ppid),
                            //woId: parseInt(woid),
                            salesOrderId: parseInt(soid),
                            wonumber: wonumber,
                            partId: parseInt(partid),
                            partType: parseInt(parttype),
                            parentlevel: '',
                            calcWOQty: parseInt(qnty),
                            planCompletionDate: formattedDt.toISOString(),
                            soComplDate: soDt.toISOString(),
                            routingId: parseInt(0),
                            startingOpNo: parseInt(0),
                            endingOpNo: parseInt(0),
                            reloadOption: "inactive",
                            status: parseInt(0),
                            active: 2,
                            for_Ref: 'Y'
                        };

                        api.post("/WorkOrder/ProductionPlanPost", inactiveppwo).then((data) => {
                            //console.log(data);
                        }).catch((error) => {
                        });
                    }
                    loadWO();
                    var splitSumQty = 0;
                    var tablebody = $("#Popup6Grid tbody");
                    $(tablebody).html("");//empty tbody

                    for (i = 0; i < splitwos.length; i++) {
                        splitSumQty += Number(splitwos[i].calcWOQty || 0);
                        $(tablebody).append(AppUtil.ProcessTemplateData("Popup6GridRow", splitwos[i]));
                    }
                    $("#popup6SplitSumQty").val(splitSumQty);
                    $('input[name="popup6Radiobtn"]').prop('disabled', true);

                    $('#numbersplitwopopup6').prop('disabled', true);

                    $('#popup6SaveWo').prop('disabled', true);

                    $('#popup6CreateWO').prop('disabled', true);

                    $('.popup6wochk').prop('disabled', true);

                    $('#popup6SelectAll').prop('disabled', true);
                });
                $('#popup6RecombineWO').off('change');

                $('#popup6RecombineWO').on('change', function () {

                    if ($(this).is(':checked')) {

                        var parentWOId =
                            $('#popup6SplitParentWOId').val();

                        if (!confirm(
                            'Recombine all split WOs into a single WO?'
                        )) {
                            $(this).prop('checked', false);
                            return;
                        }

                        api.post('/WorkOrder/RecombineSplitWO?parentWOId='+ parentWOId)
                            .then((data) => {

                                alert('WO recombined successfully');
                                var tablebody = $("#Popup6Grid tbody");
                                $(tablebody).html("");//empty tbody
                                $('#popup6RecombineDiv').hide();
                                $('#popup6').modal('hide');
                                $('input[name="popup6Radiobtn"]').prop('disabled', false);

                                $('#numbersplitwopopup6').prop('disabled', false);

                                $('#popup6SaveWo').prop('disabled', false);

                                $('#popup6CreateWO').prop('disabled', false);

                                $('.popup6wochk').prop('disabled', true);

                                $('#popup6SelectAll').prop('disabled', false);
                                loadWO();

                            })
                            .catch((error) => {

                                console.error(error);

                            });
                    }

                });

            }



            // Call API here
        });

    });
    //$('#popup5').on('hidden.bs.modal', function (event) {
    //    var $modal = $(this);
    //    $modal.find('button[id=popup5SaveWo]').unbind('click');
    //    $("#pup5PatNo").text();
    //    $("#popup5WoComplDtField").val();
    //    $("#popup5CalcWoQnty").val();
    //    $("#popup5PlanWoQntyField").val();
    //    //var formattedDate = WoComplDate.split("-").reverse().join("/");
    //    //document.getElementById('popup5WoComplDtField').value = formattedDate;
    //    //$("#ManualPlanWoQty").val(planwoqty);
    //    $("#popup5woid").val();
    //    $("#popup5soid").val();
    //    $("#popup5partId").val();
    //    $("#popup5partType").val();
    //    $("#popup5WoNumber").text();
    //    $("#popup5WoNumberField").val();
    //    $("#popup5WoComplDt").val();
    //    $("#popup5Status").val();
    //});

    $('#popup5Routing').on('change', (e) => {
        const routeId = $(e.target).val();
        // make an API call to get data for select2 based on the selected studentId
        api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
            //console.log(data);
            const selectElement = $('#popup5StartingOp');
            const selectEndOpNo = $('#popup5EndingOp');
            $.each(data, (index, item) => {
                selectElement.html("");
                selectElement.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
            });
            const reversedData = data.slice().reverse();
            selectEndOpNo.html('');
            $.each(reversedData, (index, item) => {
                selectEndOpNo.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
            });
        }).catch((error) => {
            console.error(error);
        });
        api.getbulk("/WorkOrder/GetRoutingById?routingId=" + routeId)
            .then((routing) => {
                 const mkPartId = routing.mkPartId;
                if (mkPartId) {

                    $('#ddlMakeFromPopup5') .val(mkPartId)    .trigger('change');

                }
                else {

                    console.log("MkPartId is empty");

                    $('#ddlMakeFromPopup5').val("");

                }

            })
            .catch((error) => {

                console.error("GetRoutingById Error:", error);

                $('#ddlMakeFromPopup5').val("");

            });
    });
    $('#popup5').on('hidden.bs.modal', function (event) {

        const selectElement = $('#popup5StartingOp');
        const selectEndOpNo = $('#popup5EndingOp');
        selectElement.html("");
        selectEndOpNo.html('');

    });
    //function showFreezeLoadingScreen() {
    //    // Show preloader
    //    document.getElementById('preloader').style.display = 'block';
    //    document.getElementById('status').style.display = 'block';

    //    $.ajax({
    //        type: "POST",
    //        url: '/WorkOrder/FreezeWorkOrder', // Your controller method
    //        success: function (data) {

    //            // Keep existing logic
    //            $("#CalculateMatlReq").prop("disabled", false);

    //            // Hide preloader
    //            document.getElementById('preloader').style.display = 'none';
    //            document.getElementById('status').style.display = 'none';

    //            // Show alert after freezing
    //            alert("Allocation is done. No more changes to Workorder Quantity since workorders are Freezed.");
    //        },
    //        error: function () {

    //            // Hide preloader on error also
    //            document.getElementById('preloader').style.display = 'none';
    //            document.getElementById('status').style.display = 'none';

    //            alert("Error while freezing Work Order.");
    //        }
    //    });
    //}

    $("#SimulationMenu").on("click", function () {
        //showFreezeLoadingScreen();
        //loadWO();
        //loadProcPlan();
        //$("#CalculateMatlReq").prop("disabled", false);
        window.location.href = '/S!M@l@T!L';
    });
    $("#CalculateMatlReq").on("click", function () {
        $("#DetailedProcPlanBtns").show();
        $("#DetailedStatusMsg").show();
        $("#MatlBtn").prop("disabled", false);
        $("#DetailedStatusMsg").val("Review Material Procurement Plan by selecting Matl Proc Plan and Send for Approval ");
    });
    $("#popup5SaveWo").on("click", function () {
        var ppid = parseInt($("#popup5ppid").val());
        var woid = parseInt($("#popup5woid").val());
        var popup = parseInt($("#popup5popupId").val());
        var soid = parseInt($("#popup5soid").val());
        var partid = parseInt($("#popup5partId").val());
        var parttype = parseInt($("#popup5partType").val());
        var wostatus = parseInt($("#popup5Status").val());
        var soqty = parseInt($("#popup5CalcWoQnty").val());
        var planWoQty = parseInt($("#popup5PlanWoQntyField").val());
        var makefromid = parseInt($("#ddlMakeFromPopup5").val());
        var wonumber = $("#popup5WoNumberField").val();
        var WoComplDate = new Date(Date.parse($('#popup5WoComplDtField').val()));
        var formattedDate;
        var routingid = $("#popup5Routing").val();
        var startingOpNo = $("#popup5StartingOp").val();
        var endingOpNo = $("#popup5EndingOp").val();
        var compldt = $("#popup5WoComplDt").val();
        const restrictDt = new Date(compldt.split("-").reverse().join("-"));
        var resultData = [];
        if (isNaN(WoComplDate.getTime())) {
            alert("Please Enter the WO Compl Date.");
            return false;
            // or display an error message to the user
        } else if (WoComplDate < restrictDt) {
            alert("Wo Completion Date Should Be Greater Than Current Completion Date");
            return false;
            // or display an error message to the user
        }
        else {
            //formattedDate = WoComplDate.toISOString();   popup5WoComplDt
            //var maxAllowedDate = new Date(Date.parse($('#popup5WoComplDt').val()));
            //if (WoComplDate > maxAllowedDate) {
            //    alert("WO Compl Date is greater.");
            //    return false;
            //} else {
                formattedDate = WoComplDate.toISOString();
            //}
        }

        //if (planWoQty < soqty) {
        //    alert("Plan Wo Qnty Should Be Greater Or Equal To Calc. WO Qnty.");
        //    return false;
        //}

        var rowData = {
            productionPlanId: parseInt(ppid),
           
            planCompletionDate: formattedDate,
            routingId: parseInt(routingid),
            input_Part_No: parseInt(makefromid),
            
        };

        api.post("/WorkOrder/ProductionPlanPostchild", rowData).then((data) => {
           
           // resultData.push(...data);
            $('#popup5').modal('hide');
            if (popup == 4) {
                $('#popup4').modal('hide');
            }
            if (popup == 6) {
                $('#popup6').modal('hide');
            }
            loadWO();
          
        }).catch((error) => {
        });

    });

    $('#popup5Edit').on('shown.bs.modal', function (event) {
        var relatedTarget = $(event.relatedTarget);
        var ppid = relatedTarget.data("productionplanid");
        var workOrderId = relatedTarget.data("workorderid");
        var salesOrderId = relatedTarget.data("salesorderid");
        var woNumber = relatedTarget.data("wonumber");
        var popuop = relatedTarget.data("popup");
        var routingId = relatedTarget.data("routingid");
        //var partNo = relatedTarget.data("partno");
        var partNo = $("#popup4PartNo").val();
        var planCompletionDateStr = relatedTarget.data("plancompletiondatestr");
        var partId = relatedTarget.data("partid");
        var partType = relatedTarget.data("parttype");
        var parentLevel = relatedTarget.data("parentlevel");
        var planWOQty = relatedTarget.data("calwoqty");
        var woNumber = relatedTarget.data("wonumber");
        var wostatus = relatedTarget.data("wostatus");
        var reloadoption = relatedTarget.data("pfreloadoption");
        $("#popup5EditWoComplDtField").val(
            planCompletionDateStr.split("-").reverse().join("-")
        );
        $("#popup5EditPatNo").text(partNo);
        $("#popup5EditWoNumber").text(woNumber);
       // $("#popup5WoComplDtField").val(planCompletionDateStr);
        $("#popup5EditCalcWoQnty").val(planWOQty);
        $("#popup5EditPlanWoQntyField").val(planWOQty);
        $("#popup5Editwoid").val(workOrderId);
        $("#popup5Editppid").val(ppid);
        $("#popup5Editsoid").val(salesOrderId);
        $("#popup5EditpartId").val(partId);
        $("#popup5EditpartType").val(partType);
        $("#popup5EditWoNumberField").val(woNumber);
        $("#popup5EditWoComplDt").val(planCompletionDateStr);
        $("#popup5EditStatus").val(wostatus);
        $("#popup5Reloadoption").val(reloadoption);
        $("#popup5EditQntyOnHand").val(0);

        var baltomanuf = planWOQty - 0;
        $("#popup5EditBalQnty").val(baltomanuf);
        $("#popup5EditPlanWoQnty").val(baltomanuf);
        $("#popup5Editpopupid").val(popuop);


        
        if (partType === 1) {

            $("#P5EditDivRouting").show().addClass("row");
           ;

            api.getbulk(
                "/WorkOrder/GetRoutings?manufPartId=" +
                parseInt(partId)
            ).then((data) => {

                const selectElement = $('#popup5EditRouting');

                selectElement.prop("disabled", false);
                selectElement.html("");

                if (data.length === 1) {

                    $('#popup5EditRouting').prop('readonly', true);
                    $('#popup5EditRouting').css('pointer-events', 'none');

                    $.each(data, function (index, item) {

                        selectElement.append(
                            `<option value="${item.routingId}">
                            ${item.routingName}
                         </option>`
                        );

                    });

                    var routeId = $('#singleRouting').val();

                    $('#popup5EditStartingOp').prop('readonly', true);
                    $('#popup5EditStartingOp').css('pointer-events', 'none');

                    $('#popup5EditEndingOp').prop('readonly', true);
                    $('#popup5EditEndingOp').css('pointer-events', 'none');

                    api.getbulk(
                        "/WorkOrder/RoutingSteps?routingId=" + routeId
                    ).then((steps) => {

                        const startddl = $('#popup5EditStartingOp');
                        const endddl = $('#popup5EditEndingOp');

                        startddl.html("");
                        endddl.html("");

                        $.each(steps, function (index, item) {

                            startddl.append(
                                `<option value="${item.stepId}">
                                ${item.stepNumber}
                             </option>`
                            );

                        });

                        const reversed = steps.slice().reverse();

                        $.each(reversed, function (index, item) {

                            endddl.append(
                                `<option value="${item.stepId}">
                                ${item.stepNumber}
                             </option>`
                            );

                        });

                       // loadWoP3SubConSIngle();

                    });

                }
                else {

                    selectElement.append(
                        `<option value="0">--Select--</option>`
                    );

                    $.each(data, function (index, item) {

                        selectElement.append(
                            `<option value="${item.routingId}">
                            ${item.routingName}
                         </option>`
                        );

                    });

                    // Select saved routing


                }

            });

            $('#popup5EditStartingOp').prop("disabled", false);
            $('#popup5EditEndingOp').prop("disabled", false);

            //====================================
            // Make From
            //====================================

            $("#ddlMakeFromPopup5Edit").empty();

            api.get(
                "/masters/SortedMPMakeFromListeditwo?partId=" +
                partId
            )
                .then((data) => {

                    const uniqueMPF =
                        [...new Set(data.map(x => x.mpPartId))]
                            .map(id => data.find(x => x.mpPartId === id));

                    $("#ddlMakeFromPopup5Edit").append(
                        "<option value=''>-- Select Make From --</option>"
                    );

                    uniqueMPF.forEach(function (mpm) {

                        $("#ddlMakeFromPopup5Edit").append(
                            "<option value='" + mpm.mpPartId + "'>" +
                            mpm.inputPartNo +
                            " / " +
                            mpm.mfDescription +
                            "</option>"
                        );

                    });

                    if (uniqueMPF.length === 1) {

                        $("#ddlMakeFromPopup5Edit")
                            .val(uniqueMPF[0].mpPartId)
                            .prop("disabled", true);
                    }
                    else {

                        $("#ddlMakeFromPopup5Edit")
                            .prop("disabled", true);
                    }
                    //$('#popup5EditRouting')
                    //    .val(routingId)
                    //    .trigger('change');

                    setTimeout(function () {

                        //$('#popup5EditStartingOp').val(wo.startingOpNo);
                        //$('#popup5EditEndingOp').val(wo.endingOpNo);

                    }, 1500);
                });

        }
        else {

            $("#P5EditDivRouting").hide();

            

            $('#popup5EditRouting')
                .html("")
                .prop("disabled", true);

            $('#popup5EditStartingOp')
                .html("")
                .prop("disabled", true);

            $('#popup5EditEndingOp')
                .html("")
                .prop("disabled", true);
        }
    });

    //$('#popup5EditRouting').on('change', (e) => {
    //    const routeId = $(e.target).val();
    //    // make an API call to get data for select2 based on the selected studentId
    //    api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
    //        //console.log(data);
    //        const selectElement = $('#popup5EditStartingOp');
    //        const selectEndOpNo = $('#popup5EditEndingOp');
    //        $.each(data, (index, item) => {
    //            selectElement.html("");
    //            selectElement.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
    //        });
    //        const reversedData = data.slice().reverse();
    //        selectEndOpNo.html('');
    //        $.each(reversedData, (index, item) => {
    //            selectEndOpNo.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
    //        });
    //    }).catch((error) => {
    //        //console.error(error);
    //    });
    //});
    $('#popup5EditRouting').on('change', (e) => {
        const routeId = $(e.target).val();
       

        api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
            //console.log(data);
            //const uniqueData = [...new Set(data.map(item => item.stepOperation))];
            const uniqueData = data.filter((item, index, self) =>
                self.findIndex((t) => t.stepOperation === item.stepOperation) === index
            );
            const selectElement = $('#popup5EditStartingOp');
            const selectEndOpNo = $('#popup5EditEndingOp');
            selectElement.html("");
            $.each(uniqueData, (index, item) => {
                selectElement.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
            });
            const reversedData = uniqueData.slice().reverse();
            selectEndOpNo.html('');
            $.each(reversedData, (index, item) => {
                selectEndOpNo.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
            });
        }).catch((error) => {
            console.error(error);
        });
        api.getbulk("/WorkOrder/GetRoutingById?routingId=" + routeId)
            .then((routing) => {



                const mkPartId = routing.mkPartId;



                if (mkPartId) {



                    $('#ddlMakeFromPopup5Edit')
                        .val(mkPartId)
                        .trigger('change');

                }
                else {

                    console.log("MkPartId is empty");

                    $('#ddlMakeFromPopup5Edit').val("");

                }

            })
            .catch((error) => {

                console.error("GetRoutingById Error:", error);

                $('#ddlMakeFromPopup5Edit').val("");

            });
    });
    $("#popup5EditSaveWo").on("click", function () {
        var ppid = parseInt($("#popup5Editppid").val());
        var popup = parseInt($("#popup5Editpopupid").val());
        var woid = parseInt($("#popup5Editwoid").val());
        var soid = parseInt($("#popup5Editsoid").val());
        var partid = parseInt($("#popup5EditpartId").val());
        var parttype = parseInt($("#popup5EditpartType").val());
        var wostatus = parseInt($("#popup5EditStatus").val());
        var soqty = parseInt($("#popup5EditCalcWoQnty").val());
        var planWoQty = parseInt($("#popup5EditPlanWoQntyField").val());
        var wonumber = $("#popup5EditWoNumberField").val();
        var WoComplDate = new Date(Date.parse($('#popup5EditWoComplDtField').val()));
        var formattedDate;
        var routingid = $("#popup5EditRouting").val();
        var startingOpNo = $("#popup5EditStartingOp").val();
        var endingOpNo = $("#popup5EditEndingOp").val();
        var reloadoption = $("#popup5Reloadoption").val();
        var maxAllowedDate = new Date(Date.parse($('#popup5EditWoComplDtField').text()));
        var makeFromId = $("#ddlMakeFromPopup5Edit").val();
        var resultData = [];
        if (isNaN(WoComplDate.getTime())) {
            alert("Please Enter the WO Compl Date.");
            return false;
            // or display an error message to the user
        } else {
            //formattedDate = WoComplDate.toISOString();   popup5WoComplDt
            if (WoComplDate < maxAllowedDate) {
                alert("Wo Completion Date Should Be Greater Than Current Completion Date");
                return false;
            } else {
                formattedDate = WoComplDate.toISOString();
            }
        }

        //if (planWoQty < soqty) {
        //    alert("Plan Wo Qnty Should Be Greater Or Equal To Calc. WO Qnty.");
        //    return false;
        //}

        var rowData = {
            productionPlanId: parseInt(ppid),
            planCompletionDate: formattedDate,
            routingId: parseInt(routingid),
            startingOpNo: parseInt(startingOpNo),
            endingOpNo: parseInt(endingOpNo),
            reloadOption: reloadoption,
            status: parseInt(wostatus),
            input_Part_No: makeFromId
        };

        api.post("/WorkOrder/ProductionPlanPostchild", rowData).then((data) => {
            //console.log(data);
            //resultData.push(data);
            //loadWoP5SubConEdit();
            loadSplitWOs(ppid, popup);
            $('#popup5Edit').modal('hide');
            //loadWO();
            //reloadWO(reloadoption, partid);
        }).catch((error) => {
        });

    });

    /*----proc update moq 
    var checkboxes = $("#SalesOrders1 tbody input[type='checkbox']:checked");
      checkboxes.each(function (index, checkbox) {
            var row = checkbox.parentNode.parentNode;
            var rowData = {
                salesOrderId: parseInt($(row).find("td:eq(1)").text()),
                wonumber: "",
                partId: parseInt($(row).find("td:eq(3)").text()),
                partType: 0,
                partlevel: ' ',
                calcWOQty: parseInt($(row).find("td:eq(8)").text()),
                planCompletionDate: $(row).find("td:eq(12)").text()
            };
            var balanceSoQty = parseInt($(row).find("td:eq(9)").text())
            if (balanceSoQty > 0) {
                rowData.calcWOQty = balanceSoQty;
            }
            // Group by PartId
            if (partIdMap[rowData.partId]) {
                partIdMap[rowData.partId].calcWOQty += rowData.calcWOQty;
                SalesorderId.push([rowData.partId, rowData.salesOrderId]);
                let currentDate = new Date(rowData.planCompletionDate);
                let storedDate = new Date(partIdMap[rowData.partId].planCompletionDate);
                if (currentDate < storedDate) {
                    partIdMap[rowData.partId].planCompletionDate = rowData.planCompletionDate;
                    partIdMap[rowData.partId].salesOrderId = rowData.salesOrderId;
                }
            } else {
                partIdMap[rowData.partId] = rowData;
                SalesorderId.push([rowData.partId, rowData.salesOrderId]);
            }
        });
*/


    $("#UpdateMOQ").on("click", function () {
        var selectedRowsData = [];
        $("#ProcPlanGrid tbody tr").each(function () {
            var row = $(this);
            var partType = row.find("td:eq(5)").text().trim();

            // MOQ update only for RawMaterial and BOF
            if (partType !== "RawMaterial" && partType !== "BOF") {
                return; // skip SubCon
            }
            var combinedFlag = row.find("td:eq(21)").text(); //  CombinedProcPlan (adjust index) 
            var childCount = parseInt(row.find("td:eq(20)").text()) || 1; //  ChildCount
            var calcQty = parseInt(row.find("td:eq(8)").text()) || 0;
            var moq = parseInt(row.find("td:eq(11)").text()) || 0;
            console.log("RAW TD:", row.find("td:eq(19)").html());
            console.log("TEXT:", row.find("td:eq(19)").text());
            var combinedIds = row.find(".combinedIds").text().trim();
            var rowData = {
                procPlanId: parseInt(row.find("td:eq(1)").text()),
                partId: parseInt(row.find("td:eq(3)").text()),
                partType: row.find("td:eq(5)").text(),
                calc_Proc_Qnty: parseFloat(row.find("td:eq(8)").text()),
                plan_Proc_Qnty: parseFloat(row.find("td:eq(10)").text()),
                moq: parseInt(row.find("td:eq(11)").text()),
                uomid: 0,
                workOrderId: parseInt(row.find("td:eq(2)").text()),
              combinedIds: row.find("td:eq(19)").text()
               
            };

            // Ensure plan_Proc_Qnty is at least the MOQ
            //if (combinedFlag === "Y") {
            //    moq = Math.ceil(moq / childCount+1); // split MOQ
            //} //  STEP 2: Apply your EXACT logic
            if (calcQty < moq) {
                if (combinedFlag === "Y") {
                    moq = Math.ceil(moq / childCount ); // split MOQ

                    rowData.plan_Proc_Qnty = moq;
                }
                else {
                    rowData.plan_Proc_Qnty = moq;
                }
            } else {
                rowData.plan_Proc_Qnty = calcQty;
            }
            selectedRowsData.push(rowData);
        });

        //selectedRowsData = Object.values(temprowdata);
        if (selectedRowsData.length > 0) {
        $.ajax({
            type: "POST",
            url: '/WorkOrder/UpdateProcPlanMOQ',
            contentType: "application/json; charset=utf-8",
            headers: { 'Content-Type': 'application/json' },
            data: JSON.stringify(selectedRowsData),
            dataType: "json",
            success: function (result) {
                loadProcPlan();
            }
        });
        } else {
            alert("No data found in the table.");
        }
    });
 

    $("#ReleaseWo").on("click", function () {
       
        //var checkboxes = $("#detailedPlanWo tbody input[type='checkbox']:checked"); // Select only checked checkboxes
        //var selectedRowsData = {};
        //var partIdMap = {};
        //var SalesorderId = [];
        //var WoSoRel = [];
        //var WoSOMethod = {};

        //checkboxes.each(function (index, checkbox) {
        //    var row = checkbox.parentNode.parentNode;
        //    var rowData = {
        //        productionPlanId: parseInt($(row).find("td:eq(15)").text()),
        //        salesOrderId: parseInt($(row).find("td:eq(2)").text()),
        //        wonumber: "",
        //        partId: parseInt($(row).find("td:eq(3)").text()),
        //        partType: 0,
        //        partlevel: ' ',
        //        calcWOQty: parseInt($(row).find("td:eq(7)").text()),
        //        planCompletionDate: $(row).find("td:eq(16)").text(),
        //        status: 3,
        //        reloadOption:""
        //    };
        //    var balanceSoQty = parseInt($(row).find("td:eq(9)").text())
        //    if (balanceSoQty > 0) {
        //        rowData.calcWOQty = balanceSoQty;
        //    }
        //    // Group by PartId
        //    if (partIdMap[rowData.partId]) {
        //        partIdMap[rowData.partId].calcWOQty += rowData.calcWOQty;
        //        SalesorderId.push([rowData.partId, rowData.salesOrderId]);
        //        let currentDate = new Date(rowData.planCompletionDate);
        //        let storedDate = new Date(partIdMap[rowData.partId].planCompletionDate);
        //        if (currentDate < storedDate) {
        //            partIdMap[rowData.partId].planCompletionDate = rowData.planCompletionDate;
        //            partIdMap[rowData.partId].salesOrderId = rowData.salesOrderId;
        //        }
        //    } else {
        //        partIdMap[rowData.partId] = rowData;
        //        SalesorderId.push([rowData.partId, rowData.salesOrderId]);
        //    }
        //});

        //selectedRowsData = Object.values(partIdMap);
       
        //    $.ajax({
        //        type: "POST",
        //        url: '/WorkOrder/MultipleProductionUpdateWOPost',
        //        contentType: "application/json; charset=utf-8",
        //        headers: { 'Content-Type': 'application/json' },
        //        data: JSON.stringify(selectedRowsData),
        //        dataType: "json",
        //        success: function (result) {
        //            //alert(result);
                   
        //            console.log(result);
                   
        //            window.locationre = result.url;
        //            loadWO();
        //            loadProcPlan();
        //        }
        //    });
        //}
    });

    $("#ReleasePo").on("click", function () {
        var selectedRowsData = [];
        var temprowdata = {};
        var checkboxes = $("#ProcPlanGrid tbody input[type='checkbox']:checked");
        checkboxes.each(function (index, checkbox) {
            var row = checkbox.parentNode.parentNode;
            var rowData = {
                procPlanId: parseInt($(row).find("td:eq(1)").text()),
                partId: parseInt($(row).find("td:eq(3)").text()),
                poQnty: parseFloat($(row).find("td:eq(10)").text()),
                planPoReceiptDate: $(row).find("td:eq(16)").text(),
                companyId: parseInt($(row).find("td:eq(17)").text()),
                combinedIds: $(row).find("td:eq(19)").text()
            };
            //if (rowData.plan_Proc_Qnty < rowData.moq) {
            //    rowData.plan_Proc_Qnty = rowData.moq;
            //}
           // temprowdata[rowData.partId] = rowData;
            selectedRowsData.push(rowData);
        });

        //selectedRowsData = Object.values(temprowdata);
        if (selectedRowsData.length > 0) {
            $.ajax({
                type: "POST",
                url: '/WorkOrder/MulitplePOdetails',
                contentType: "application/json; charset=utf-8",
                headers: { 'Content-Type': 'application/json' },
                data: JSON.stringify(selectedRowsData),
                dataType: "json",
                success: function (result) {
                    loadProcPlan();
                    alert("Selected PO Sent For Approval");
                }
            });
        } else {
            alert("Please select at least one material");
        }
    });


    $('#popup8').on('shown.bs.modal', function (event) {
        document.getElementById('bomlistPop').style.filter = 'blur(5px)';
        var relatedTarget = $(event.relatedTarget);
        var partid = relatedTarget.data("partid");
        var wono = relatedTarget.data("wono");
        var customername = relatedTarget.data("customername");
        var partno = relatedTarget.data("partno");
        var partdesc = relatedTarget.data("partdesc");
        var ppids = relatedTarget.data("ppid");
        $("#P8partNoSpan").text(partno);
        $("#P8partDescSpan").text(partdesc);
        LoadWhereBomWo(ppids);
    });

    $('#popup8').on('hidden.bs.modal', function (event) {
        document.getElementById('bomlistPop').style.filter = 'none';
    });
    $('#popup9').on('hidden.bs.modal', function (event) {
        document.getElementById('matlPop').style.filter = 'none';
    });
    $('#popup9').on('shown.bs.modal', function (event) {
        document.getElementById('matlPop').style.filter = 'blur(5px)';
        var relatedTarget = $(event.relatedTarget);
        var partid = relatedTarget.data("partid");
        var customername = relatedTarget.data("customername");
        var partno = relatedTarget.data("partno");
        var partdesc = relatedTarget.data("partdesc");
        var qnty = relatedTarget.data("qnty");
        var calcdate = relatedTarget.data("calcdate");
        var woids = relatedTarget.data("woids");
        var procplanId = relatedTarget.data("procplanid");
        $("#P9PartNoSpan").text(partno);
        $("#P9PartDescSpan").text(partdesc);
        $("#P9BalQnty").val(qnty);
        $("#P9DateReqd").val(calcdate);
        $("#P9PoQnty").val(qnty);
        $("#P9RptDate").val(calcdate);
        LoadWhereRMWo(procplanId);
    });

    $('#popup10').on('shown.bs.modal', function (event) {
        $("#P10UnitSpan").text("Nos");
        var newNamevalidate = document.getElementById('P10AgrDate');
        newNamevalidate.style.border = '';
        var P20DelQnty = document.getElementById('P10AddnInfo');
        P20DelQnty.style.border = '';
        var relatedTarget = $(event.relatedTarget);
        var partid = relatedTarget.data("partid");
        var customername = relatedTarget.data("customername");
        var partno = relatedTarget.data("partno");
        var partdesc = relatedTarget.data("partdesc");
        var moq = relatedTarget.data("moq");
        var qnty = relatedTarget.data("qnty");
        var calcdate = relatedTarget.data("calcdate");
        var uom = relatedTarget.data("uom");
        var price = relatedTarget.data("price");
        var woid = relatedTarget.data("woid");
        var supplierId = relatedTarget.data("supplierid");
        $("#popup10PartNo").text(partno);
        $("#P10partdesc").text(partdesc);
        $("#P10UnitSpan").text(uom);
        $("#P10TotalPoQnty").val(qnty);
        $("#P10CalcReq").val(qnty);
        $("#P10balQnty").val(qnty);
        $("#P10DelQnty").val(qnty);
        $("#P10DateReqd").val(calcdate);
        let [day, month, year] = calcdate.split("-");
        let dateObject = new Date(year, month - 1, day);
        let formattedDate = dateObject.toISOString().split('T')[0];
        $("#P10AgrDate").val(formattedDate);
        $("#P10Moq").val(moq);
        $("#P10Convprice").val(price);
        $("#P10UnitRout").val(price);
        $("#Popup10Woid").val(woid);
        $("#P10AddnInfo").val('');
        //$("#P10AgrDate").val('');
        GetAllSubPOCons(woid);
        LoadSupplierRM(partid, supplierId);
        //var chekboxes = document.getElementById('flexSwitchCheckDefault');
        //if (chekboxes.checked) {
        //    $("#P10AddNextDel").prop('disabled', false);
        //    $("#multipleDeliverySection").show();
        //} else {
        //    $("#P10AddNextDel").prop('disabled', true);

        //}
        $("#multipleDeliverySection").hide();
        $("#P10SupplierGrid").hide();

        $("#P10AddNextDel").prop('disabled', true);
        $("#P10SaveWo").prop('disabled', true);
        $("#P10AddnInfo").prop('disabled', true);
        $("#P10AgrDate").prop('disabled', true);
        $("#P10DelQnty").prop('disabled', true);

        $("#flexSwitchCheckDefault").change(function () {

            if ($(this).is(":checked")) {
                // Multiple delivery dates
                $("#multipleDeliverySection").show();
                $("#P10SupplierGrid").show();
                $("#P10AddNextDel").prop('disabled', false);
                $("#P10SaveWo").prop('disabled', false);
                $("#P10AddnInfo").prop('disabled', false);
                $("#P10AgrDate").prop('disabled', false);
                $("#P10DelQnty").prop('disabled', false);
            }
            else {
                // Single delivery date
                $("#P10AgrDate").val(formattedDate);
                $("#P10DelQnty").val(qnty);
                $("#multipleDeliverySection").hide();
                $("#P10SupplierGrid").hide();
                $("#P10AddNextDel").prop('disabled', true);
                $("#P10SaveWo").prop('disabled', true);
                $("#P10AddnInfo").prop('disabled', true);
                $("#P10AgrDate").prop('disabled', true);
                $("#P10DelQnty").prop('disabled', true);
            }

        });

    });
    $("#ProcessInfo").on("click", function () {
        $("#viewDoc").modal("show");
        ViewFile();
    });
    $("#P10AddNextDel").on("click", function () {
        $("#P10DelQnty").val('');
        $("#P10AgrDate").val('');
        $("#P10Convprice").val('');
        //$("#P10Supplier").val('');
        $("#Popup10WoSubConId").val('');
        $("#P10AddnInfo").val('');

    });
    $("#P10AddOtherSupp").on("click", function () {
        $("#P10DelQnty").val('');
        $("#P10AgrDate").val('');
        $("#P10Convprice").val('');
        $("#P10Supplier").val('');
        $("#Popup10WoSubConId").val('');
        $("#P10AddnInfo").val('');

    });
    $("#btnPurClose").on("click", function () {
        var bal = $("#P10balQnty").val();
        if (subcontotal != 0 && subcontotal < bal) {
            alert("Total Qnty should greater than or equal to the Bal Qnty to Procure (Plan Proc. Qnty) ");
            return false;
        } else {
            loadProcPlan();
            $("#popup10").modal("hide");
        }
    });

    $('#ChkMatlCriticalPart').change(function () {
        let table = document.getElementById("ProcPlanGrid");
        if (table) {
            let rows = table.getElementsByTagName("tbody")[0].getElementsByTagName("tr");

            for (let row of rows) {
                let dateReqdCell = row.cells[10]; // "Date Reqd" column
                let calcReceiptCell = row.cells[12]; // "Calculated Receipt Date" column

                if (dateReqdCell && calcReceiptCell) {
                    let dateReqd = new Date(dateReqdCell.innerText.trim().split("-").reverse().join("-"));
                    let calcReceiptDate = new Date(calcReceiptCell.innerText.trim().split("-").reverse().join("-"));

                    if (calcReceiptDate > dateReqd) {
                        row.style.backgroundColor = "red"; // Highlight the row in red
                        row.style.color = "white"; // Make text readable
                    }
                }
            }
        }
    });
    $('#chkP10RoutPrice').change(function () {
        if ($(this).is(':checked')) {
            var qnt = $("#P10UnitRout").val();
            $("#P10Convprice").val(qnt);
        }
    });
    $('#chkP10UpdateQnty').change(function () {
        if ($(this).is(':checked')) {
            var qnt = $("#P10Moq").val();
            $("#P10TotalPoQnty").val(qnt);
        }
    });
    $("#P10SaveWo").on("click", function () {
        //var qntys = $("#P10DelQnty").val();
        //var P20AgrDate = $("#P10AgrDate").val();
        //var P20AddnInfo = $("#P10AddnInfo").val();
        //var P20Convprice = $("#P10Convprice").val();
        //var P20Supplier = $("#P10Supplier").val();
        //var Newwoid = $("#Popup10Woid").val();
        //var P10CalcReq = $("#P10CalcReq").val();
        //var subconid = $("#Popup10WoSubConId").val();
        //var P10balQnty = $("#P10balQnty").val();
        //var balQtyToProcure = parseInt(P10balQnty);
        //var rowData = {
        //    woSubConSupplierId: parseInt(subconid),
        //    procPlanId: parseInt(Newwoid),
        //    supplierId: parseInt(P20Supplier),
        //    qnty: qntys,
        //    procPrice: P20Convprice,
        //    addnInfo: P20AddnInfo,
        //    recieptDate: P20AgrDate
        //};
        ////if (subconid.length === 0) {
        ////    if (parseInt(qntys) < balQtyToProcure) {
        ////        alert("Delivery Qnty should greater than or equal to the Bal Qnty to Procure (Plan Proc. Qnty) ");
        ////        return false;
        ////    }
        ////}

        //if (P20AgrDate.length <= 0) {
        //    var newNamevalidate = document.getElementById('P10AgrDate');
        //    newNamevalidate.style.border = '2px solid red';
        //    return false;
        //} else {
        //    var newNamevalidate = document.getElementById('P10AgrDate');
        //    newNamevalidate.style.border = '';
        //}
        ////if (P20AddnInfo.length <= 0) {
        ////    var newNamevalidate = document.getElementById('P10AddnInfo');
        ////    newNamevalidate.style.border = '2px solid red';
        ////    return false;
        ////} else {
        ////    var newNamevalidate = document.getElementById('P10AddnInfo');
        ////    newNamevalidate.style.border = '';
        ////}
       

        //api.post("/WorkOrder/WoSubConSupplier", rowData).then((data) => {
        //    //loadWO();
        //    GetAllSubPOCons(Newwoid);
        //}).catch((error) => {
        //});
        var qntys = $("#P10DelQnty").val();
        var P20AgrDate = $("#P10AgrDate").val();
        var P20Convprice = $("#P10Convprice").val();
        var P20Supplier = $("#P10Supplier").val();

        var parentProcPlanId = parseInt($("#Popup10Woid").val());

        if (P20AgrDate.length <= 0) {
            $("#P10AgrDate").css("border", "2px solid red");
            return false;
        } else {
            $("#P10AgrDate").css("border", "");
        }

        // Construct new child ProcPlan
        var rowData = {

            procPlanId: 0,

            // Parent relationship
            parentProcplanId: parentProcPlanId,

            // Supplier details
            supplierId: parseInt(P20Supplier) || 0,
            leadTimeInDays: 0,
            minimumOrderQuantity: parseInt($("#P10Moq").val()) || 0,
            price: parseFloat(P20Convprice) || 0,

            // Delivery details
            plan_Proc_Qnty: parseFloat(qntys) || 0,
            planReceiptDate: P20AgrDate
        };

        var listprocplan = [];
        listprocplan.push(rowData);

        $.ajax({
            type: "POST",
            url: '/WorkOrder/PostProcPlanSplit',
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify(listprocplan),
            dataType: "json",
            success: function (data) {
                GetAllSubPOCons(parentProcPlanId);
            },
            error: function (error) {
                console.log(error);
            }
        });
    });
    $("#P10UpdateWo").on("click", function () {

        var qntys = $("#P10DelQnty").val();
        var P20AgrDate = $("#P10AgrDate").val();
        var P20Convprice = $("#P10Convprice").val();
        var P20Supplier = $("#P10Supplier").val();

        var parentProcPlanId = parseInt($("#Popup10Woid").val());
        var procPlanId = parseInt($("#P10EditProcPlanId").val());

        if (P20AgrDate.length <= 0) {
            $("#P10AgrDate").css("border", "2px solid red");
            return false;
        } else {
            $("#P10AgrDate").css("border", "");
        }

        var selectedSupplier = $("#P10Supplier").find(":selected");
        var supplierList = $("#P10Supplier").data("suppliers") || [];
        var supplierData = supplierList.find(x => x.pSupplierId == P20Supplier);

        var rowData = {
            procPlanId: procPlanId,
            parentProcplanId: parentProcPlanId,
            supplierId: parseInt(P20Supplier) || 0,
            leadTimeInDays: supplierData ? supplierData.leadTimeInDays : 0,
            minimumOrderQuantity: parseInt($("#P10Moq").val()) || 0,
            price: parseFloat(P20Convprice) || 0,
            plan_Proc_Qnty: parseFloat(qntys) || 0,
            planReceiptDate: P20AgrDate
        };

        $.ajax({
            type: "POST",
            url: '/WorkOrder/PostProcPlanSplit',
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify([rowData]),
            dataType: "json",
            success: function (data) {
                $("#P10EditProcPlanId").val(0);
                $("#P10UpdateWo").hide();
                $("#P10SaveWo").show();

                GetAllSubPOCons(parentProcPlanId);
            },
            error: function (error) {
                console.log(error);
            }
        });
    });





    //---Filtering---
    $("#searchWoPartNo").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#detailedPlanWo tbody tr").filter(function () {
            $(this).toggle($(this.children[5]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#detailedPlanWo tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });

    $("#searchBomWoType").on("change", function () {
        var selectedValue = $(this).val(); // 0, 1, 2 etc
        var $tableBody = $("#BomListGrid tbody");

        // Remove old "No Records"
        $tableBody.find(".norecordsfound").remove();

        // Show all
        if (selectedValue === "0") {
            $tableBody.find("tr").show();
            return;
        }

        $("#BomListGrid tbody tr").each(function () {

            let woType =
                $(this).children().eq(12).text().trim().toLowerCase();

            let showRow = false;

            if (selectedValue === "1") {
                showRow = woType === "prodn";
            }
            else if (selectedValue === "2") {
                showRow = woType === "build to stock";
            }


            $(this).toggle(showRow);
        });

        // No records
        if ($tableBody.find("tr:visible").length === 0) {
            $tableBody.append(`
            <tr class="norecordsfound">
                <td colspan="20" style="text-align:center; color:#888;">
                    <strong>No Records Found</strong>
                </td>
            </tr>
        `);
        }
    });





    $('#checkcritcalpartpopup').on('click', function () {
        var $tableBody = $("#BomListGrid tbody");

        // Remove old "No Records"
        $tableBody.find(".norecordsfound").remove();

        if ($(this).is(':checked')) {

            $("#BomListGrid tbody tr").each(function () {

                let criticalPart =
                    $(this).children().eq(8).text().trim().toUpperCase();

                // show only Y
                $(this).toggle(criticalPart === "Y");
            });

            // No records check
            if ($tableBody.find("tr:visible").length === 0) {
                $tableBody.append(`
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align:center; color:#888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>
            `);
            }

        } else {
            // Show all rows
            $("#BomListGrid tbody tr").show();
        }
    });




    $("#searchMcDWoType").on("change", function () {
        var selectedValue = $(this).val(); // 0, 1, 2 etc
        var $tableBody = $("#MachineTimeListDetail tbody");

        // Remove old "No Records"
        $tableBody.find(".norecordsfound").remove();

        // Show all
        if (selectedValue === "0") {
            $tableBody.find("tr").show();
            return;
        }

        $("#MachineTimeListDetail tbody tr").each(function () {

            let woType =
                $(this).children().eq(13).text().trim().toLowerCase();

            let showRow = false;

            if (selectedValue === "1") {
                showRow = woType === "prodn";
            }
            else if (selectedValue === "2") {
                showRow = woType === "build to stock";
            }


            $(this).toggle(showRow);
        });

        // No records
        if ($tableBody.find("tr:visible").length === 0) {
            $tableBody.append(`
            <tr class="norecordsfound">
                <td colspan="20" style="text-align:center; color:#888;">
                    <strong>No Records Found</strong>
                </td>
            </tr>
        `);
        }
    });





    $('#checkboxmcutilization').on('click', function () {
        var $tableBody = $("#MachineTimeListDetail tbody");

        // Remove old "No Records"
        $tableBody.find(".norecordsfound").remove();

        if ($(this).is(':checked')) {

            $("#MachineTimeListDetail tbody tr").each(function () {

                let criticalPart =
                    $(this).children().eq(14).text().trim().toUpperCase();

                // show only Y
                $(this).toggle(criticalPart === "Y");
            });

            // No records check
            if ($tableBody.find("tr:visible").length === 0) {
                $tableBody.append(`
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align:center; color:#888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>
            `);
            }

        } else {
            // Show all rows
            $("#MachineTimeListDetail tbody tr").show();
        }
    });


    function parseDDMMYYYY(dateStr) {
        if (!dateStr) return null;

        let parts = dateStr.split("-");
        if (parts.length !== 3) return null;

        return new Date(
            parseInt(parts[2], 10),      // year
            parseInt(parts[1], 10) - 1,  // month (0-based)
            parseInt(parts[0], 10)       // day
        );
    }

    $('#CheckCriticalPart').on('click', function () {
        var $tableBody = $("#detailedPlanWo tbody");

        // Remove old "No Records"
        $tableBody.find(".norecordsfound").remove();

        if ($(this).is(':checked')) {

            $("#detailedPlanWo tbody tr").each(function () {

                let date1Text = $(this).children().eq(12).text().trim();
                let date2Text = $(this).children().eq(13).text().trim();

                // If either date missing → hide row
                if (!date1Text || !date2Text) {
                    $(this).hide();
                    return;
                }

                // Convert to Date objects
                let date1 = parseDDMMYYYY(date1Text);
                let date2 = parseDDMMYYYY(date2Text);

                if (!date1 || !date2 || isNaN(date1) || isNaN(date2)) {
                    $(this).hide();
                    return;
                }

              

                // Show only when date1 > date2
                $(this).toggle(date1 > date2);
            });

            // No records check
            if ($tableBody.find("tr:visible").length === 0) {
                $tableBody.append(`
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align:center; color:#888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>
            `);
            }

        } else {
            // Show all rows
            $("#detailedPlanWo tbody tr").show();
        }
    });

    $('#checkparentlevel').on('click', function () {
        var $tableBody = $("#detailedPlanWo tbody");

        // Remove old "No Records"
        $tableBody.find(".norecordsfound").remove();

        if ($(this).is(':checked')) {

            $("#detailedPlanWo tbody tr").each(function () {
                let parentLevel =
                    $(this).children().eq(22).text().trim().toUpperCase();

                // show only Y
                $(this).toggle(parentLevel === "Y");
            });

            // No records check
            if ($tableBody.find("tr:visible").length === 0) {
                $tableBody.append(`
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align:center; color:#888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>
            `);
            }

        } else {
            // Show all rows
            $("#detailedPlanWo tbody tr").show();
        }
    });


    $("#searchWoPartDesc").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#detailedPlanWo tbody tr").filter(function () {
            $(this).toggle($(this.children[5]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#detailedPlanWo tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });

    $("#searchWoNumber").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#detailedPlanWo tbody tr").filter(function () {
            $(this).toggle($(this.children[4]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#detailedPlanWo tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });

    $("#searchWoPartType").on("change", function () {
        var selectedValue = $(this).val();
        if (selectedValue == "0") {
            $("#detailedPlanWo tbody tr").show();
            return;
        }
        $("#detailedPlanWo tbody tr").filter(function () {
            $(this).toggle($(this.children[19]).text().toLowerCase().indexOf(selectedValue) > -1)
        });// show only the filtered rows
        var $tableBody = $("#detailedPlanWo tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });
    $("#searchWoType").on("change", function () {
        var selectedValue = $(this).val();
        var $tableBody = $("#detailedPlanWo tbody");

        // Remove old "No Records"
        $tableBody.find(".norecordsfound").remove();

        // Show all if "All" selected
        if (selectedValue === "0") {
            $tableBody.find("tr").show();
            return;
        }

        $("#detailedPlanWo tbody tr").each(function () {
            let showRow = false;

            // Build to Stock
            if (selectedValue == "2") {
                showRow = $(this).children().eq(22).text().trim().toLowerCase() === "y";
            }

            // Production
            else if (selectedValue == "1") {
                showRow = $(this).children().eq(14).text().trim().toLowerCase() === "prodn";
            }

            $(this).toggle(showRow);
        });

        // No records check
        if ($tableBody.find("tr:visible").length === 0) {
            $tableBody.append(`
            <tr class="norecordsfound">
                <td colspan="20" style="text-align:center; color:#888;">
                    <strong>No Records Found</strong>
                </td>
            </tr>
        `);
        }
    });

    $("#searchMatProcPartNo").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#ProcPlanGrid tbody tr").filter(function () {
            $(this).toggle($(this.children[4]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#ProcPlanGrid tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });

    $("#searchMatProcPartDesc").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#ProcPlanGrid tbody tr").filter(function () {
            $(this).toggle($(this.children[4]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#ProcPlanGrid tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });

    $("#searchMatProcPartType").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#ProcPlanGrid tbody tr").filter(function () {
            $(this).toggle($(this.children[5]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#ProcPlanGrid tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });
    $("#searchMatSupplier").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#ProcPlanGrid tbody tr").filter(function () {
            $(this).toggle($(this.children[6]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#ProcPlanGrid tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });
    $("#searchBomProcPartNo").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#BomListGrid tbody tr").filter(function () {
            $(this).toggle($(this.children[3]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#BomListGrid tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });

    $("#searchBomProcPartDesc").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#BomListGrid tbody tr").filter(function () {
            $(this).toggle($(this.children[3]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#BomListGrid tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });

    $("#searchBomProcPartType").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#BomListGrid tbody tr").filter(function () {
            $(this).toggle($(this.children[4]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#detailedPlanWo tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });

    $("#searchMCSummaryLocation").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#McTimeListSummary tbody tr").filter(function () {
            $(this).toggle($(this.children[0]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#McTimeListSummary tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });

    $("#searchMCSummarMCType").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#McTimeListSummary tbody tr").filter(function () {
            $(this).toggle($(this.children[1]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#McTimeListSummary tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });
    $("#searchMCSummaryMachine").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#McTimeListSummary tbody tr").filter(function () {
            $(this).toggle($(this.children[2]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#McTimeListSummary tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });
    $("#inhouseChk").on("change", function () {
        if ($(this).is(":checked")) {
            var d = "Y";
            var value = d.toLowerCase();
            $("#McTimeListSummary tbody tr").filter(function () {
                $(this).toggle($(this.children[7]).text().toLowerCase().indexOf(value) > -1)
            });
            var $tableBody = $("#McTimeListSummary tbody");
            if ($tableBody.find("tr:visible").length === 0) {
                const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
                $tableBody.append(noRecordsRow);
            } else {
                $tableBody.find(".norecordsfound").remove();
            }
        } else {
            $("#McTimeListSummary tbody tr").show();
        }
    });
    $("#subconChk").on("change", function () {
        if ($(this).is(":checked")) {
            var d = "N";
            var value = d.toLowerCase();
            $("#McTimeListSummary tbody tr").filter(function () {
                $(this).toggle($(this.children[7]).text().toLowerCase().indexOf(value) > -1)
            });
            var $tableBody = $("#McTimeListSummary tbody");
            if ($tableBody.find("tr:visible").length === 0) {
                const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
                $tableBody.append(noRecordsRow);
            } else {
                $tableBody.find(".norecordsfound").remove();
            }
        } else {
            $("#McTimeListSummary tbody tr").show();
        }
    });

    $("#searchMCDetailParttNo").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#MachineTimeListDetail tbody tr").filter(function () {
            $(this).toggle($(this.children[0]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#MachineTimeListDetail tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });
    $("#searchMCDetailPartDesc").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#MachineTimeListDetail tbody tr").filter(function () {
            $(this).toggle($(this.children[0]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#detailedPlanWo tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });
    $("#searchMCDetailWoRef").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#MachineTimeListDetail tbody tr").filter(function () {
            $(this).toggle($(this.children[2]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#detailedPlanWo tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });
    $("#searchMCDetailLocation").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#MachineTimeListDetail tbody tr").filter(function () {
            $(this).toggle($(this.children[3]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#MachineTimeListDetail tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });
    $("#searchMCDetailMCType").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#MachineTimeListDetail tbody tr").filter(function () {
            $(this).toggle($(this.children[5]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#MachineTimeListDetail tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });
    $("#searchMCDetailMachine").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#MachineTimeListDetail tbody tr").filter(function () {
            $(this).toggle($(this.children[6]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#MachineTimeListDetail tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $tableBody.append(noRecordsRow);
        } else {
            $tableBody.find(".norecordsfound").remove();
        }
    });

    $('#P20Supplier').on('change', (e) => {
        const routeId = $(e.target).val();
        var NewStartOpNo = $("#NewStartOpNo").val();
        if (NewStartOpNo == null) {
            StartingOpNo = $("#StartingOpNo").val();
        }
        if (NewStartOpNo == null) {
            NewStartOpNo = $("#popup7StartingOpNo").val();
        }
        if (NewStartOpNo == null) {
            NewStartOpNo = $("#singleStartOpNo").val();
        }
        api.get("/routings/subcons?stepId=" + NewStartOpNo).then((data) => {
            var edata = data.filter(item => item.supplierId == routeId);
            if (edata[0].strPreferredSubCon === "") {
                $("#P20PreferredSpan").hide();
            } else {
                $("#P20PreferredSpan").show();
            }
            var cost = edata[0].costPerPart;
            $("#P20UnitRout").val(cost);
            if (edata[0].strPreferredSubCon === "") {
                $("#P20PreferredSpan").hide();
            } else {
                $("#P20PreferredSpan").show();
            }
        }).catch((error) => {
            //console.error(error);
        });
    });
    $('#popup20').on('shown.bs.modal', function (event) {
        var relatedTarget = $(event.relatedTarget);
        var woid = 7;
        $("#flexSwitchCheckDefault").prop("disabled", false);
        var salesOrderId = relatedTarget.data("salesorderid");
        var woNumber = relatedTarget.data("wonumber");
        var partNo = relatedTarget.data("partno");
        var stepid = relatedTarget.data("stepid");
        var planwoqty = relatedTarget.data("qntys");
        var P20DelQnty = document.getElementById('P20DelQnty');
        P20DelQnty.style.border = '';
        $('#P20AgrDate').val('');
        $('#P20AddnInfo').val('');
        $("#flexSwitchCheckDefault").prop("checked", false);
        $("#P20AddNextDel").prop("disabled", true);
        var P20AddnInfo = document.getElementById('P20AddnInfo');
        P20AddnInfo.style.border = '';
        var P20AgrDate = document.getElementById('P20AgrDate');
        P20AgrDate.style.border = '';
        var P20DelQnty = document.getElementById('P20DelQnty');
        P20DelQnty.style.border = '';
        supdate = {};
        subcontotal = 0;
        if (woid == 7) {
            var subqnt = $("#popup5BalQnty").val();
            var reqddate = $("#popup5WoComplDt").val();
            var NewRouting = $("#popup5Routing").val();
            var NewStartOpNo = $("#popup5StartingOp").val();
            var NewStartOpNoText = $("#popup5StartingOp option:selected").text();
            var pup5PatNo = $("#pup5PatNo").text();
            var Newwoid = $("#popup5ppid").val();
            GetAllSubCons(Newwoid);
            $("#P20DelQnty").val(planwoqty);
            $("#P20WoQnty").val(planwoqty);
            $("#P20DateReqd").val(reqddate);
            $("#Popup20Woid").val(Newwoid);
            $("#popup20PartNo").text(pup5PatNo);
            $("#P20OpnoSpan").text(NewStartOpNoText);

            api.get("/routings/subcons?stepId=" + NewStartOpNo).then((data) => {
                const selectElement = $('#P20Supplier');
                selectElement.html("");
                $.each(data, (index, item) => {
                    selectElement.append(`<option value="${item.supplierId}">${item.company}</option>`);
                });
                if (data.length == 1) {
                    $("#P20AddOtherSupp").prop("disabled", true);
                } else {
                    $("#P20AddOtherSupp").prop("disabled", false);
                }
                var edata = data;
                if (edata[0].strPreferredSubCon === "") {
                    $("#P20PreferredSpan").hide();
                } else {
                    $("#P20PreferredSpan").show();
                }
            });
            api.get("/masters/masterparts").then((data) => {
                var edata = data.filter(item => item.partNo == pup5PatNo);
                $("#P20partdesc").text(edata[0].description);
                api.get("/WorkOrder/GetManufPart?routingId=" + edata[0].partId).then((pdata) => {
                    var epdata = pdata;
                    $("#P20Convprice").val(epdata.priceSettledwithCustomer_INR);
                    $("#P20UnitRout").val(epdata.priceSettledwithCustomer_INR);
                });
            });
        }
    });
    $("#P20AddNextDel").on("click", function () {
        $("#P20DelQnty").val('');
        $("#P20AgrDate").val('');
        $("#P20Convprice").val('');
        //$("#P10Supplier").val('');
        $("#Popup20WoSubConId").val('');
        $("#P20AddnInfo").val('');
        var P20DelQnty = document.getElementById('P20DelQnty');
        P20DelQnty.style.border = '';
        var P20AddnInfo = document.getElementById('P20AddnInfo');
        P20AddnInfo.style.border = '';
        var P20AgrDate = document.getElementById('P20AgrDate');
        P20AgrDate.style.border = '';

    });
    $("#P20AddOtherSupp").on("click", function () {
        $("#P20DelQnty").val('');
        $("#P20AgrDate").val('');
        $("#P20Convprice").val('');
        $("#P20Supplier").val('');
        $("#Popup20WoSubConId").val('');
        $("#P20AddnInfo").val('');
        var P20DelQnty = document.getElementById('P20DelQnty');
        P20DelQnty.style.border = '';
        var P20AgrDate = document.getElementById('P20AgrDate');
        P20AgrDate.style.border = '';
        var P20AddnInfo = document.getElementById('P20AddnInfo');
        P20AddnInfo.style.border = '';
    });
    var supdate = {};
    var totalwoplanqnty = 0;
    $("#P20SaveWo").on("click", function () {
        var qntys = $("#P20DelQnty").val();
        var P20AgrDate = $("#P20AgrDate").val();
        var P20AddnInfo = $("#P20AddnInfo").val();
        var P20Convprice = $("#P20Convprice").val();
        var P20Supplier = $("#P20Supplier").val();
        var Newwoid = $("#Popup20Woid").val();
        var Popup20WoSubConId = $("#Popup20WoSubConId").val();
        var P10DateReqd = $("#P20DateReqd").val();
        var P10balQnty = $("#P20WoQnty").val();
        var balQtyToProcure = parseInt(P10balQnty);
        var diff = parseInt(balQtyToProcure) - parseInt(subcontotal);
        if (Popup20WoSubConId.length === 0) {
            if (parseInt(qntys) > diff || subcontotal > balQtyToProcure) {
                alert("Delivery Qnty should be less than or equal to the Difference Quantity" + diff);
                return false;
            }
        }
        if (qntys.length <= 0 || parseInt(qntys) == 0) {
            var newNamevalidate = document.getElementById('P20DelQnty');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var P20DelQnty = document.getElementById('P20DelQnty');
            P20DelQnty.style.border = '';
        }
        if (P20AgrDate.length <= 0) {
            var newNamevalidate = document.getElementById('P20AgrDate');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var P20DelQnty = document.getElementById('P20AgrDate');
            P20DelQnty.style.border = '';
        }
        if (P20AddnInfo.length <= 0) {
            var newNamevalidate = document.getElementById('P20AddnInfo');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var P20DelQnty = document.getElementById('P20AddnInfo');
            P20DelQnty.style.border = '';
        }
        const currentDate = new Date();
        const userDate = new Date(P20AgrDate);
        const lessDate = new Date(P10DateReqd);
        if (userDate < currentDate || userDate < lessDate) {
            alert('Please Enter A Date Greater Than Today\'s Date And Less Than Date Reqd.');
            $("#P20AgrDate").val('');
            return;
        }
        var delv = "";
        var chekboxes = document.getElementById('flexSwitchCheckDefault');
        if (chekboxes.checked) {
            $("#P20AddNextDel").prop('disabled', false);
            delv = "MD";
        } else {
            $("#P20AddNextDel").prop('disabled', true);
            delv = "SDD";
        }
        var rowData = {
            woSubConSupplierId: parseInt(Popup20WoSubConId),
            woId: parseInt(Newwoid),
            supplierId: parseInt(P20Supplier),
            deliveryDate: delv,
            qnty: qntys,
            procPrice: P20Convprice,
            addnInfo: P20AddnInfo,
            recieptDate: P20AgrDate
        };

        api.post("/WorkOrder/WoSubConSupplier", rowData).then((data) => {
            //loadWO();
            $("#Popup20WoSubConId").val('');
            GetAllSubCons(Newwoid);
        }).catch((error) => {
        });
    });


    $('#wohold').on('hidden.bs.modal', function (event) {

        var newNamevalidate = document.getElementById('WoComment');
        newNamevalidate.style.border = '';
        $("#WoComment").val('');
        //if (holdsalesorder) {
        //    LoadSalesOrders(salesCustOrderId);
        //}
    });

    $('#wohold').on('shown.bs.modal', function (event) {
        var relatedTarget = $(event.relatedTarget);
        var workOrderId = relatedTarget.data("workorderid");
        var salesOrderId = relatedTarget.data("salesorderid");
        var woNumber = relatedTarget.data("wonumber");
        var partNo = relatedTarget.data("partno");
        var partDesc = relatedTarget.data("partdesc");
        var planCompletionDateStr = relatedTarget.data("plancompletiondatestr");
        var partId = relatedTarget.data("partid");
        var partType = relatedTarget.data("parttype");
        var wostatus = relatedTarget.data("status");
        var planWOQty = relatedTarget.data("calwoqty");
        var routingid = relatedTarget.data("routingid");
        var startingopno = relatedTarget.data("startingopno");
        var endingopno = relatedTarget.data("endingopno");
        var buildtostock = relatedTarget.data("buildtostock");
        var ppid = relatedTarget.data("parentwoid");
        //var formattedDate = planCompletionDateStr.split("-").reverse().join("-");

        //$("#popup7PartNo").text(partNo);
        //$("#P7partdesc").text(partDesc);
        //$("#HoldPartNoField").val(partNo);
       // $("#HolWoComlDt").val(formattedDate);
        $("#HoldPlanWoQnty").val(planWOQty);
        $("#HoldWorkOrderId").val(ppid);
        $("#HoldSalesOrderId").val(salesOrderId);
        $("#HoldPartId").val(partId);
        $("#HoldPartType").val(partType);
        $("#HoldWoNumber").val(woNumber);
        $("#HoldWoStatus").val(wostatus);
        $("#HoldRoutingId").val(routingid);
        $("#HoldStartingOpNo").val(startingopno);
        $("#HoldEndingOpNo").val(endingopno);
        $("#HoldBuildToStock").val(buildtostock);
        var statusstr = relatedTarget.data("holdstr");

        if (wostatus == 8) {
            $("#SpanWoHold").text("Resume");
        } else {
            $("#SpanWoHold").text("Hold");
        }

    });


    $("#BtnWOHold").on("click", function () {
        var woid = parseInt($("#HoldWorkOrderId").val());
        var soid = parseInt($("#HoldSalesOrderId").val());
        var partid = parseInt($("#HoldPartId").val());
        var parttype = parseInt($("#HoldPartType").val());
        var wostatus = parseInt($("#HoldWoStatus").val());
        var planWoQty = parseInt($("#HoldPlanWoQnty").val());
        //var soqty = parseInt($("#NewTotalSoQty").val());
        var wonumber = $("#HoldWoNumber").val();
        var WoComplDate = new Date(Date.parse($('#HolWoComlDt').val()));
        //var formattedDate = WoComplDate.toISOString();
        var routingid = $("#HoldRoutingId").val();
        var startingOpNo = $("#HoldStartingOpNo").val();
        var endingOpNo = $("#HoldEndingOpNo").val();
        var buildToStock = $("#HoldBuildToStock").val();
        var WoComment = $("#WoComment").val();

        if (WoComment.length == 0) {
            var newNamevalidate = document.getElementById('WoComment');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('WoComment');
            newNamevalidate.style.border = '';
        }
        if (buildToStock == 'Y') {

        } else {
            buildToStock = '';
        }
        if (wostatus === 8) {
            wostatus = 10;
        } else {
            wostatus = 8;
        }
        var rowData = {
            parentWoId: parseInt(woid),
            status: parseInt(wostatus),
            comment: WoComment
        };

        api.post("/workorder/BomListWait", rowData).then((data) => {
            //console.log(data);
            $('#wohold').modal('hide');
            loadBomList();
            loadProcPlan();
            loadWO();
            loadMcTimeListDetail();
        }).catch((error) => {
        });
    });
});

function LoadWhereBomWo(partid) {

    var combinedIds = partid;
    $.ajax({
        type: "GET",
        url: "/WorkOrder/GetBOMwhereused",
        data: { ids: combinedIds },

        success: function (data) {

            data = data.filter(item => item.active !== 2);
            console.log("BOM Where used WO Details:", data);

            var tablebody = $("#BomListWhereGrid tbody");
            $(tablebody).html(""); // empty tbody

            if (data.length === 0) {
                const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
                $(tablebody).append(noRecordsRow);
            }

            for (i = 0; i < data.length; i++) {

                data[i].calc_Qnty = data[i].calcWOQty;
                data[i].calcReceiptDateStr = data[i].planCompletionDateStr;
                if (data[i].partType == 1) {
                    data[i].child_Part_No_Type = "Manf";
                } else if (data[i].partType == 2) {
                    data[i].child_Part_No_Type = "Assy";
                } else if (data[i].partType == 0 || data[i].partType == 3) {
                    data[i].child_Part_No_Type = "BOF";
                } else if (data[i].partType == 4) {
                    data[i].child_Part_No_Type = "RM";
                }
                $(tablebody).append(AppUtil.ProcessTemplateData("BomListWhereRow", data[i]));
            }
        },

        error: function (xhr, status, error) {
            console.error("Error loading RM Where Used:", error);
        }
    });
    //api.getbulk("/WorkOrder/AllProductionWo").then((data) => {
    //    data = data.filter(item => item.active !== 2);
    //    data = data.filter(item => item.parentWoId === 0);
    //    data = data.filter(item => item.woNumber === partid);
    //    var tablebody = $("#BomListWhereGrid tbody");
    //    $(tablebody).html("");//empty tbody
    //    //console.log(data);
    //    for (i = 0; i < data.length; i++) {

    //        data[i].calc_Qnty = data[i].calcWOQty;
    //        data[i].calcReceiptDateStr = data[i].planCompletionDateStr;
    //        if (data[i].partType == 1) {
    //            data[i].child_Part_No_Type = "Manf";
    //        } else if (data[i].partType == 2) {
    //            data[i].child_Part_No_Type = "Assy";
    //        } else if (data[i].partType == 0 || data[i].partType == 3) {
    //            data[i].child_Part_No_Type = "BOF";
    //        }else if (data[i].partType == 4) {
    //            data[i].child_Part_No_Type = "RM";
    //        }
    //        $(tablebody).append(AppUtil.ProcessTemplateData("BomListWhereRow", data[i]));
    //    }
    //}).catch((error) => {
   // });
}


function LoadWhereRMWo(partid) {
    var combinedId = partid;

    $.ajax({
        type: "GET",
        url: "/WorkOrder/GetMaterialwhereused",
        data: { id: combinedId },

        success: function (data) {

            data = data.filter(item => item.active !== 2);
            console.log("RM Where used WO Details:", data);

            var tablebody = $("#MatlWhereGrid tbody");
            $(tablebody).html(""); // empty tbody

            if (data.length === 0) {
                const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
                $(tablebody).append(noRecordsRow);
            }

            for (let i = 0; i < data.length; i++) {
                $(tablebody).append(AppUtil.ProcessTemplateData("MatlWhereGridRow", data[i]));
            }
        },

        error: function (xhr, status, error) {
            console.error("Error loading RM Where Used:", error);
        }
    });
}
function LoadSupplierRM(partid, supplierId) {
    api.getbulk("/masters/partpurchasesfor?partId=" + parseInt(partid)).then((data) => {
        const selectElement = $('#P10Supplier');
        selectElement.html("");
        //$.each(data, (index, item) => {
        //    selectElement.append(`<option value="${item.pSupplierId}">${item.pSupplier}</option>`);
        //});
        //if (data[0].preferredSupplier == 1) {
        //    $("#P10PreferredSpan").show();
        //} else {
        //    $("#P10PreferredSpan").hide();
        //}
        //if (data.length == 1) {
        //    $("#P10AddOtherSupp").prop("disabled", true);
        //} else {
        //    $("#P10AddOtherSupp").prop("disabled", false);
        //}
        selectElement.data("suppliers", data);

        $.each(data, (index, item) => {
            selectElement.append(
                `<option value="${item.pSupplierId}">${item.pSupplier}</option>`
            );
        });

        // Automatically select supplier saved in ProcPlan
        if (supplierId && data.some(x => x.pSupplierId == supplierId)) {
            selectElement.val(supplierId);
        }

        // Update details for currently selected supplier
        selectElement.trigger("change");

        if (data.length == 1) {
            $("#P10AddOtherSupp").prop("disabled", true);
        } else {
            $("#P10AddOtherSupp").prop("disabled", false);
        }
    }).catch((error) => {
    });
}
$("#P10Supplier").off("change").on("change", function () {

    const supplierId = $(this).val();

    const suppliers = $(this).data("suppliers") || [];

    const selectedSupplier = suppliers.find(
        x => x.pSupplierId == supplierId
    );

    if (selectedSupplier) {

        // Preferred supplier indicator
        if (selectedSupplier.preferredSupplier == 1) {
            $("#P10PreferredSpan").show();
        } else {
            $("#P10PreferredSpan").hide();
        }

        // Update MOQ and Price
        $("#P10Moq").val(selectedSupplier.minimumOrderQuantity);
        $("#P10Convprice").val(selectedSupplier.price);
        $("#P10UnitRout").val(selectedSupplier.price);
    }

});
function loadWoP5SubConEdit() {
    var routingId = parseInt($("#popup5EditCalcWoQnty").val());
    var planqnty = parseInt($("#popup5CalcWoQnty").val());
    const StartingOpNo = $('#popup5EditStartingOp option:selected').text();
    const EndingOpNo = $('#popup5EditEndingOp option:selected').text();
    api.getbulk("/WorkOrder/Subcon?routingId=" + routingId).then((data) => {
        var tablebody = $("#subConGridP5Edit tbody");
        $(tablebody).html("");//empty tbody
        //console.log(data);
        let groupedData = {};
        data.forEach((item) => {
            if (!groupedData[item.routingStepId]) {
                groupedData[item.routingStepId] = { ...item };
            } else {
                groupedData[item.routingStepId] = {
                    ...item,
                    noOfOperations: groupedData[item.routingStepId].noOfOperations + item.noOfOperations
                };
            }
        });
        data = Object.values(groupedData);
        for (i = 0; i < data.length; i++) {
            let splitqnty = Math.round(planqnty / data.length);
            data[i].qnty = splitqnty;
            data[i].startingOpNo = StartingOpNo;
            data[i].endingOpNo = EndingOpNo;
            data[i].woid = "5N";
            if (data[i].noOfOperations == 1) {
                data[i].multipleSource = "N";
            } else {
                data[i].multipleSource = "Y";
            }
            $(tablebody).append(AppUtil.ProcessTemplateData("subConGridP3Row", data[i]));
        }
    }).catch((error) => {
    });
}
function loadWoP5SubConNew() {
    var routingId = parseInt($("#popup5Routing").val());
    var planqnty = parseInt($("#popup5CalcWoQnty").val());
    const StartingOpNo = "5";
    const EndingOpNo = "5";
    api.getbulk("/WorkOrder/Subcon?routingId=" + routingId).then((data) => {
        var tablebody = $("#subConGridP5New tbody");
        $(tablebody).html("");//empty tbody
        //console.log(data);
        let groupedData = {};
        data.forEach((item) => {
            if (!groupedData[item.routingStepId]) {
                groupedData[item.routingStepId] = { ...item };
            } else {
                groupedData[item.routingStepId] = {
                    ...item,
                    noOfOperations: groupedData[item.routingStepId].noOfOperations + item.noOfOperations
                };
            }
        });
        data = Object.values(groupedData);
        for (let i = 0; i < data.length; i++) {
            let splitqnty = Math.round(planqnty / data.length);
            data[i].qnty = splitqnty;
            data[i].startingOpNo = StartingOpNo;
            data[i].endingOpNo = EndingOpNo;
            data[i].woid = "7";
            if (data[i].noOfOperations == 1) {
                data[i].multipleSource = "N";
            } else {
                data[i].multipleSource = "Y";
            }
            // Dynamically add or exclude the dropdown div
            data[i].dropdownHTML = data[i].noOfOperations === 1
                ? ""
                : `
                <div class="dropdown float-center">
                    <a href="#" class="dropdown-toggle arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                        <i class="mdi mdi-dots-vertical"></i>
                    </a>
                    <div class="dropdown-menu dropdown-menu-end">
                        <a href="javascript:void(0);" class="dropdown-item" data-bs-toggle="modal" 
                           data-workorderid="${data[i].woid}" data-salesorderid="${data[i].salesOrderId}"  data-stepid="${data[i].routingStepId}"
                           data-wonumber="${data[i].woNumber}" data-qntys="${data[i].qnty}" data-partno="${data[i].partNo}"
                           data-bs-target="#popup20">Edit</a>
                    </div>
                </div>`;
        }

        // Append the rows to the table
        data.forEach((row) => {
            let rowHTML = `
                <tr>
                    <td>${row.company}</td>
                    <td>${row.qnty}</td>
                    <td>${row.startingOpNo}</td>
                    <td>${row.endingOpNo}</td>
                    <td>${row.multipleSource}</td>
                    <td>${row.dropdownHTML}</td>
                </tr>`;
            $(tablebody).append(rowHTML);
        });
    }).catch((error) => {
    });
}
function EditWo(element) {
    //console.log("--Edit--");
    var relatedTarget = $(element);
    var workOrderId = relatedTarget.data("workorderid");
    if (workOrderId === 0) {
        workOrderId = relatedTarget.data("parentwoid");
    }
    var woidstr = relatedTarget.data("woidstr");
    var salesOrderId = relatedTarget.data("salesorderid");
    var woNumber = relatedTarget.data("wonumber");
    var partNo = relatedTarget.data("partno");
    var partdesc = relatedTarget.data("partdesc");
    var planCompletionDateStr = relatedTarget.data("plancompletiondatestr");
    var partId = relatedTarget.data("partid");
    var partType = relatedTarget.data("parttype");
    var parentLevel = relatedTarget.data("parentlevel");
    var calcWOQty = relatedTarget.data("calwoqty");
    var balsoqty = relatedTarget.data("balsoqty");
    var planWOQty = relatedTarget.data("planwoqty");
    var qtyonhand = relatedTarget.data("qtyonhand");
    var woNumber = relatedTarget.data("wonumber");
    var wostatus = relatedTarget.data("wostatus");
    var ppid = relatedTarget.data("ppid");
    var soCompletionDateStr = relatedTarget.data("socompletiondatestr");
    var combinedWO = relatedTarget.data("combinedwo");
    var WOSoTable = [];
    var temp = [];
    if (workOrderId > 0) {

        api.getbulk("/WorkOrder/GetSoWo?workOrderId=" + workOrderId).then((data) => {
            //console.log(data);
            $.each(data, (index, item) => {
                var rowdata = {
                    wosoId: parseInt(item.wosoId),
                    workOrderId: parseInt(item.workOrderId),
                    salesOrderId: parseInt(item.salesOrderId),

                };
                temp.push(rowdata);
            });
            
            $.ajax({
                type: "POST",
                url: '/WorkOrder/GetOneSO',
                contentType: "application/json; charset=utf-8",
                headers: { 'Content-Type': 'application/json' },
                data: JSON.stringify(temp),
                dataType: "json",
                success: function (result) {
                    window.locationre = result.url;
                    //console.log(result);
                    $.each(result, (index, item) => {
                        WOSoTable.push(item);
                    });

                    //CheckNumberOfSo(WOSoTable);     
                    if (WOSoTable.length >= 2 && partType === 2 && parentLevel == 'Y') {
                        $('#popup1').modal('show');
                        $('#popup2').modal('hide');
                        document.getElementById('WoComplDate').value = planCompletionDateStr.split("-").reverse().join("-");
                        document.getElementById('p1planComplDate').value = planCompletionDateStr.split("-").reverse().join("-");
                        $('#PlanWoQty').val(planWOQty);
                        $('#SoQty').val(calcWOQty);
                        $('#qtyonhand').val(qtyonhand);
                        $('#BalQty').val(calcWOQty - qtyonhand);
                        $('#woNumber').text(woNumber);
                        $('#partNo').text(partNo);
                        $('#P1partdesc').text(partdesc);
                        $('#p1ppid').val(ppid);
                        $('#WOID').val(workOrderId);
                        $('#SalesOrderId').val(salesOrderId);
                        $('#PartId').val(partId);
                        $('#PartType').val(partType);
                        $('#woStatus').val(wostatus);
                        
                        var tablebody = $("#multipleSO tbody");
                        $(tablebody).html("");//empty tbody

                        for (i = 0; i < WOSoTable.length; i++) {
                            $(tablebody).append(AppUtil.ProcessTemplateData("MultipleSoRow", WOSoTable[i]));
                        }


                        if (partType === 1) {
                            api.getbulk("/WorkOrder/GetRoutings?manufPartId=" + partId).then((data) => {
                                //console.log(data);
                                const selectElement = $('#routing');
                                selectElement.prop("disabled", false);
                                $.each(data, (index, item) => {
                                    selectElement.html("");
                                    selectElement.append(`<option value="0">--Select--</option>`);
                                    selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);
                                });
                            }).catch((error) => {
                            });
                            $('#StartingOpNo').prop("disabled", false);
                            $('#EndingOpNo').prop("disabled", false);
                        }
                        else {
                            $("#popup1DivRouting").hide();
                            const selectElement = $('#routing');
                            selectElement.html("");
                            selectElement.prop("disabled", true);
                            $('#StartingOpNo').html("").prop("disabled", true);
                            $('#EndingOpNo').html("").prop("disabled", true);
                        }
                    }
                    else if (WOSoTable.length === 1 && partType === 2 && parentLevel == 'Y') {
                        $('#popup3').modal('show');

                        $('#p3soNumber').text(woNumber);
                        $('#p3partNo').text(partNo + partdesc);
                        $("#singleWoComplDt").val(
                            planCompletionDateStr.split("-").reverse().join("-")
                        );
                        $("#p3woCompletedBy").text(
                            planCompletionDateStr
                                ? planCompletionDateStr.split("-").reverse().join("-")
                                : ""
                        );
                        $('#p3ppid').val(ppid);
                        $('#singleTotalSoQty').val(calcWOQty);
                        $('#singleBalSoQty').val(balsoqty);
                        $('#singleQtyOnHand').val(qtyonhand);
                        $('#singleBalToManuf').val(balsoqty - qtyonhand);

                        $('#singleWoNumber').val(woNumber);
                        $('#singlePlanWoQty').val(planWOQty);


                        if (partType === 1) {

                            $("#popup3divRouting").show().addClass("row");
                             

                            api.getbulk(
                                "/WorkOrder/GetRoutings?manufPartId=" +
                                parseInt(partId)
                            ).then((data) => {

                                const selectElement = $('#singleRouting');

                                selectElement.prop("disabled", false);
                                selectElement.html("");

                                if (data.length === 1) {

                                    $('#singleRouting').prop('readonly', true);
                                    $('#singleRouting').css('pointer-events', 'none');

                                    $.each(data, function (index, item) {

                                        selectElement.append(
                                            `<option value="${item.routingId}">
                            ${item.routingName}
                         </option>`
                                        );

                                    });

                                    var routeId = $('#singleRouting').val();

                                    $('#singleStartOpNo').prop('readonly', true);
                                    $('#singleStartOpNo').css('pointer-events', 'none');

                                    $('#singleEndOpNo').prop('readonly', true);
                                    $('#singleEndOpNo').css('pointer-events', 'none');

                                    api.getbulk(
                                        "/WorkOrder/RoutingSteps?routingId=" + routeId
                                    ).then((steps) => {

                                        const startddl = $('#singleStartOpNo');
                                        const endddl = $('#singleEndOpNo');

                                        startddl.html("");
                                        endddl.html("");

                                        $.each(steps, function (index, item) {

                                            startddl.append(
                                                `<option value="${item.stepId}">
                                ${item.stepNumber}
                             </option>`
                                            );

                                        });

                                        const reversed = steps.slice().reverse();

                                        $.each(reversed, function (index, item) {

                                            endddl.append(
                                                `<option value="${item.stepId}">
                                ${item.stepNumber}
                             </option>`
                                            );

                                        });

                                        

                                    });

                                }
                                else {

                                    selectElement.append(
                                        `<option value="0">--Select--</option>`
                                    );

                                    $.each(data, function (index, item) {

                                        selectElement.append(
                                            `<option value="${item.routingId}">
                            ${item.routingName}
                         </option>`
                                        );

                                    });

                                    // Select saved routing


                                }

                            });

                            $('#singleStartOpNo').prop("disabled", false);
                            $('#singleEndOpNo').prop("disabled", false);

                            //====================================
                            // Make From
                            //====================================

                            $("#ddlmakefrompopup3").empty();

                            api.get(
                                "/masters/SortedMPMakeFromListeditwo?partId=" +
                                partId
                            )
                                .then((data) => {

                                    const uniqueMPF =
                                        [...new Set(data.map(x => x.mpPartId))]
                                            .map(id => data.find(x => x.mpPartId === id));

                                    $("#ddlmakefrompopup3").append(
                                        "<option value=''>-- Select Make From --</option>"
                                    );

                                    uniqueMPF.forEach(function (mpm) {

                                        $("#ddlmakefrompopup3").append(
                                            "<option value='" + mpm.mpPartId + "'>" +
                                            mpm.inputPartNo +
                                            " / " +
                                            mpm.mfDescription +
                                            "</option>"
                                        );

                                    });

                                    if (uniqueMPF.length === 1) {

                                        $("#ddlmakefrompopup3")
                                            .val(uniqueMPF[0].mpPartId)
                                            .prop("disabled", true);
                                    }
                                    else {

                                        $("#ddlmakefrompopup3")
                                            .prop("disabled", true);
                                    }
                                    //$('#singleRouting')
                                    //    .val(wo.routingId)
                                    //    .trigger('change');

                                    //setTimeout(function () {

                                    //    $('#singleStartOpNo').val(wo.startingOpNo);
                                    //    $('#singleEndOpNo').val(wo.endingOpNo);

                                    //}, 1500);
                                });

                        }
                        else {

                            $("#popup3divRouting").hide();
  

                            $('#singleRouting')
                                .html("")
                                .prop("disabled", true);

                            $('#singleStartOpNo')
                                .html("")
                                .prop("disabled", true);

                            $('#singleEndOpNo')
                                .html("")
                                .prop("disabled", true);
                        }






                        //$('#p2totalSoQty').val(planWOQty);
                        //$('#p2BalQty').val(0);
                        //$('#p2WoNumber').text(woNumber);
                        //$('#p2PartNo').text(partNo);
                        //$('#p2ppid').val(ppid);
                        //$('#p2WOid').val(workOrderId);
                        //$('#p2SalesOrderId').val(salesOrderId);
                        //$('#p2PartId').val(partId);
                        //$('#p2PartType').val(partType);
                        //$('#p2Status').val(wostatus);
                        //$('#p2QtyOnHand').val(0);
                        //$('#p2PlanComplDate').text(planCompletionDateStr.split("-").reverse().join("-"));
                        //popup2show = true;
                    }
                    else {
                        if (combinedWO === 'Y') {

                            $('#popup6').modal('show');

                            // popup6 assignments

                            $('#popup6CalcWoQnty').val(calcWOQty);
                            $('#popup6PlanWoQnty').val(planWOQty);
                            $('#popup6ppid').val(ppid);
                            $('#popup6QntyOnHand').val(qtyonhand);
                            $('#popup6BalQnty').val(planWOQty);
                            $('#popup6WoNumber').text(woNumber);
                            $('#popup6PartNo').text(partNo);
                            $('#popup6woid').val(woidstr);
                            $('#popup6soid').val(salesOrderId);
                            $('#popup6partId').val(partId);
                            $('#popup6partType').val(partType);
                            $('#popup6Status').val(wostatus);
                            $('#popup6WoComplDt').val(planCompletionDateStr.split("-").reverse().join("-"));
                            $('#popup6socompletiondate').val(soCompletionDateStr.split("-").reverse().join("-"));
                            LoadCombinedWOList(woidstr)
                        }
                        else {
                            $('#popup4').modal('show');
                            $('#popup4CalcWoQnty').val(calcWOQty);
                            $('#popup4ppid').val(ppid);
                            $('#popup4QntyOnHanf').val(qtyonhand);
                            $('#popup4BalQnty').val(planWOQty);
                            $('#popup4PlanWoQnty').val(planWOQty);
                            $('#popup4WoNumber').text(woNumber);
                            $('#popup4StWoNumber').text(woNumber);
                            $('#popup4PartNo').text(partNo);
                            $('#popup4woid').val(woidstr);
                            $('#popup4soid').val(salesOrderId);
                            $('#popup4partId').val(partId);
                            $('#popup4partType').val(partType);
                            $('#popup4Status').val(wostatus);
                            $('#popup4socompletiondate').val(soCompletionDateStr.split("-").reverse().join("-"));
                            $('#popup4WoComplDt').val(planCompletionDateStr.split("-").reverse().join("-"));
                        }

                    }


                }
            });


        }).catch((error) => {
        });
    }

}
function LoadCombinedWOList(woId) {

    api.getbulk("/WorkOrder/GetCombinedWoDetailsByIds?ids=" + woId)
        .then((data) => {

            var tablebody = $("#popup6combinedwo tbody");
            tablebody.html("");

            var cumulative = 0;

            $.each(data, function (index, item) {

                cumulative += Number(item.calcWOQty);

                item.cumulativeQty = cumulative;

                tablebody.append(
                    AppUtil.ProcessTemplateData(
                        "Popup6CombinedWoRow",
                        item
                    )
                );
            });

        })
        .catch((error) => {
            console.error(error);
        });
}
function ViewFile() {
    var filename = "ProcessInfo.png";
    var xhr = new XMLHttpRequest();
    xhr.open('GET', '/masters/ViewFile?fileName=' + filename, true);
    xhr.responseType = 'arraybuffer';
    xhr.onload = function (e) {
        if (this.status == 200) {
            var blob = new Blob([this.response], { type: "image/png" });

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


function GetAllSubCons(woid) {
    api.getbulk("/WorkOrder/GetAllSubCons?woid=" + woid).then((data) => {
        //data = data.filter(item => item.woId === woid);
        var tablebody = $("#P10SupplierGrid tbody");
        $(tablebody).html("");//empty tbody
        //console.log(data);
        let totalQuantity = 0;
        let totalProcprice = 0;
        let totalprice = 0;
        subcontotal = 0;
        for (i = 0; i < data.length; i++) {
            totalQuantity += Number(data[i].qnty);
            totalProcprice += Number(data[i].procPriceQnty);
            totalprice += Number(data[i].procPrice);
            $(tablebody).append(AppUtil.ProcessTemplateData("P10SupplierGridRow", data[i]));
            subcontotal = totalQuantity;
        }
        const totalRow = `
            <tr>
                <td> </td>
                <td style="text-align: center; font-weight: bold;">Total Quantity : ${totalQuantity}</td>
                <td style="text-align: center; font-weight: bold;">Total Proc. Price : ${totalProcprice}</td>
                <td style="text-align: center; font-weight: bold;">Total Unit Price : ${totalprice}</td>
                <td> </td>
            </tr>
        `;

        $(tablebody).append(totalRow);
    }).catch((error) => {
    });
}
function GetAllSubPOCons(woid) {
    api.getbulk("/WorkOrder/GetAllPoSubCons?woid=" + woid).then((data) => {
        //data = data.filter(item => item.woId === woid);
        var tablebody = $("#P10SupplierGrid tbody");
        $(tablebody).html("");//empty tbody
        //console.log(data);
        let totalQuantity = 0;
        let totalProcprice = 0;
        let totalprice = 0;
        subcontotal = 0;
        $("#flexSwitchCheckDefault")
            .prop("checked", data.length > 0)
            .trigger("change");
        for (i = 0; i < data.length; i++) {
            totalQuantity += Number(data[i].plan_Proc_Qnty);
            totalProcprice += Number(data[i].procPriceQnty);
            totalprice += Number(data[i].price);
            $(tablebody).append(AppUtil.ProcessTemplateData("P10SupplierGridRow", data[i]));
            subcontotal = totalQuantity;
        }
        const totalRow = `
            <tr>
                <td> </td>
                <td style="text-align: center; font-weight: bold;">Total Quantity : ${totalQuantity}</td>
                <td style="text-align: center; font-weight: bold;">Total Proc. Price : ${totalProcprice}</td>
                <td style="text-align: center; font-weight: bold;">Total Unit Price : ${totalprice}</td>
                <td> </td>
            </tr>
        `;

        $(tablebody).append(totalRow);
    }).catch((error) => {
    });
}
//function EditSubSupplier(element) {
//    var relatedTarget = $(element);
//    var calcdate = relatedTarget.data("calcdate");
//    var price = relatedTarget.data("price");
//    var qnty = relatedTarget.data("qnty");
//    var subconid = relatedTarget.data("subconid");
//    var workOrderId = relatedTarget.data("woid");
//    var suppid = relatedTarget.data("suppid");
//    var addninfo = relatedTarget.data("addninfo");
//    let datePart = calcdate.split("T")[0]; 
//    $("#P10Supplier").val(suppid);
//    $("#Popup10Woid").val(workOrderId);
//    $("#Popup10WoSubConId").val(subconid);
//    $("#P10AgrDate").val(datePart);
//    $("#P10DelQnty").val(qnty);
//    $("#P10AddnInfo").val(addninfo);
//    $("#P10Convprice").val(price);
//}
function EditSubSupplier(element) {
    var relatedTarget = $(element);

    var procPlanId = relatedTarget.data("procplanid");
    var parentProcplanId = relatedTarget.data("parentprocplanid");
    var supplierId = relatedTarget.data("suppid");
    var qnty = relatedTarget.data("qnty");
    var price = relatedTarget.data("price");
    var moq = relatedTarget.data("moq");
    var leadTime = relatedTarget.data("leadtime");
    var planReceiptDate = relatedTarget.data("planreceiptdate");

    $("#P10EditProcPlanId").val(procPlanId);
    $("#Popup10Woid").val(parentProcplanId);

    $("#P10Supplier").val(supplierId);
    $("#P10DelQnty").val(qnty);
    $("#P10Convprice").val(price);
    $("#P10Moq").val(moq);
    var dateParts = planReceiptDate.split("-");
    var formattedDate = dateParts[2] + "-" + dateParts[1] + "-" + dateParts[0];

    $("#P10AgrDate").val(formattedDate);
    $("#P10SaveWo").hide();
    $("#P10UpdateWo").show();
}
//function DeleteSubSupplier(element) {
//    var relatedTarget = $(element);
//    var workOrderId = relatedTarget.data("woid");
//    var subconid = relatedTarget.data("subconid");
//    api.getbulk("/WorkOrder/DeleteSubCon?id=" + subconid).then((data) => {
//        GetAllSubCons(workOrderId);
//        GetAllSubPOCons(workOrderId);
//    });
//}
function DeleteSubSupplier(element) {

    var relatedTarget = $(element);

    var procPlanId = relatedTarget.data("procplanid");
    var parentProcplanId = relatedTarget.data("parentprocplanid");

    if (!confirm("Are you sure you want to delete this delivery?")) {
        return;
    }

    api.getbulk("/WorkOrder/DeleteProcPlanSplit?id=" + procPlanId +
        "&parentProcplanId=" + parentProcplanId).then((data) => {

            GetAllSubPOCons(parentProcplanId);

        }).catch((error) => {
            console.log(error);
        });
}
function ViewCombinedWo(el) {

    var combinedIds = $(el).data("combinedwoids"); // "1,2,3"
    var partId = $(el).data("partid");

    //if (!combinedIds || String(combinedIds).split(",").length <= 1) {
    //    alert("No consolidation for this WO");
    //    return;
    //}

    $.ajax({
        type: "GET",
        url: "/WorkOrder/GetCombinedWoDetailsByIds",
        data: { ids: combinedIds },
        success: function (data) {

            console.log("Combined WO Details:", data);

            var tbody = $("#CombinedWoTable tbody");
            tbody.empty();

            if (data.length === 0) {
                // 2. Insert the "No Records Found" row
                // We assume a standard table has a 6-column span (adjust 'colspan' as needed for your table)
                const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
                $(tbody).append(noRecordsRow);
            }
            for (i = 0; i < data.length; i++) {
               
                $(tbody).append(AppUtil.ProcessTemplateData("CombinedWoRow", data[i]));
            }

            $("#CombinedWoModal").modal("show");
        }
    });
}

// i need specify which popup
function loadSplitWOs(parentWoId,popup) {
    if (popup == 4) {
        $("#preloaderblurred").show();

        api.get("/WorkOrder/GetManualSplitWOs?parentWoId=" + parentWoId).then((data) => {

            var tablebody = $("#Popup4Grid tbody");
            $(tablebody).html("");//empty tbody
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
            else {

            }



            for (i = 0; i < data.length; i++) {

                $(tablebody).append(AppUtil.ProcessTemplateData("Popup4GridRow", data[i]));
            }

            $("#preloaderblurred").hide();

        }).catch((error) => {
            $("#preloaderblurred").hide();
        });
    }
    if (popup == 6) {
        $("#preloaderblurred").show();

        api.get("/WorkOrder/GetManualSplitWOs?parentWoId=" + parentWoId).then((data) => {

            var tablebody = $("#Popup6Grid tbody");
            $(tablebody).html("");//empty tbody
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
            else {

            }



            for (i = 0; i < data.length; i++) {

                $(tablebody).append(AppUtil.ProcessTemplateData("Popup6GridRow", data[i]));
            }

            $("#preloaderblurred").hide();

        }).catch((error) => {
            $("#preloaderblurred").hide();
        });
    }

   
}

$('#popup5Routing').on('change', (e) => {
    const routeId = $(e.target).val();
    // make an API call to get data for select2 based on the selected studentId
    //api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
    //    //console.log(data);
    //    const selectElement = $('#singleStartOpNo');
    //    const selectEndOpNo = $('#singleEndOpNo');
    //    $.each(data, (index, item) => {
    //        selectElement.html("");
    //        selectElement.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
    //    });
    //    const reversedData = data.slice().reverse();
    //    selectEndOpNo.html('');
    //    $.each(reversedData, (index, item) => {
    //        selectEndOpNo.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
    //    });
    //}).catch((error) => {
    //    //console.error(error);
    //});

    api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
        //console.log(data);
        //const uniqueData = [...new Set(data.map(item => item.stepOperation))];
        const uniqueData = data.filter((item, index, self) =>
            self.findIndex((t) => t.stepOperation === item.stepOperation) === index
        );
        const selectElement = $('#popup5StartingOp');
        const selectEndOpNo = $('#popup5EndingOp');
        selectElement.html("");
        $.each(uniqueData, (index, item) => {
            selectElement.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
        });
        const reversedData = uniqueData.slice().reverse();
        selectEndOpNo.html('');
        $.each(reversedData, (index, item) => {
            selectEndOpNo.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
        });
    }).catch((error) => {
        console.error(error);
    });
    api.getbulk("/WorkOrder/GetRoutingById?routingId=" + routeId)
        .then((routing) => {



            const mkPartId = routing.mkPartId;



            if (mkPartId) {



                $('#ddlMakeFromPopup5')
                    .val(mkPartId)
                    .trigger('change');

            }
            else {

                console.log("MkPartId is empty");

                $('#ddlMakeFromPopup5').val("");

            }

        })
        .catch((error) => {

            console.error("GetRoutingById Error:", error);

            $('#ddlMakeFromPopup5').val("");

        });
});



function showLoadingScreen() {
    document.getElementById('preloader').style.display = 'block';
    document.getElementById('status').style.display = 'block';
    $.ajax({
        type: "POST",
        url: '/WorkOrder/RedoDetailedPlanning',
        success: function (data) {
            document.getElementById('preloader').style.display = 'none';
            document.getElementById('status').style.display = 'none';
            window.location.href = '/D%231@122P%20I%255$3T%20I';
        }
    });
}