var noofWOCreation = [];
var subcontotal = 0;
var ba_masterparts = {};
var originalSelectedSOData = [];
var tempSelectedSOData = [];
var soCombinationGroups = [];
var allSalesOrders = [];

const WoOrdStatus = {
    1: "w/f Detailed Prodn Planning",
    2: "w/f WO Release",
    3: "w/f Input Matl",
    4: "w/f Prodn",
    5: "WIP",
    6: "Complete",
    7: "Short Closed",
    8: "Hold",
    9: "Deleted"
};

//function loadSO() {
//    $("#preloaderblurred").show();
//    api.getbulk("/WorkOrder/AllSalesOrders").then((data) => {
//        data = data.filter(item => item.status !== 6 && item.hold != true);
//        var tablebody = $("#SalesOrders1 tbody");
//        $(tablebody).html("");//empty tbody
//        //console.log(data);
//        if (data.length === 0) {
//            // 2. Insert the "No Records Found" row
//            // We assume a standard table has a 6-column span (adjust 'colspan' as needed for your table)
//            const noRecordsRow = `
//                <tr>
//                    <td colspan="20" style="text-align: center; color: #888;">
//                        <strong>No Records Found</strong>
//                    </td>
//                </tr>`;
//            $(tablebody).append(noRecordsRow);
//        }
//        allSalesOrders = data;
//        for (i = 0; i < data.length; i++) {
//            if (data[i].poNumber == null) {
//                continue;
//            }
//            $(tablebody).append(AppUtil.ProcessTemplateData("SalesOrderRow1", data[i]));
//        }
//        $("#preloaderblurred").hide();
//    }).catch((error) => {
//        $("#preloaderblurred").hide();
//    });
//}

function loadSO() {
    $("#preloaderblurred").show();

    api.getbulk("/WorkOrder/AllSalesOrders").then((data) => {

        data = data.filter(item => item.status !== 6 && item.hold != true);

        allSalesOrders = data;

        // Apply default ordering (duplicate Part Nos first)
        bindSalesOrderGrid(false);

        $("#preloaderblurred").hide();

    }).catch((error) => {
        $("#preloaderblurred").hide();
    });
}


function bindSalesOrderGrid(orderByDate) {

    var data = [...allSalesOrders];

    if (orderByDate) {

        // Order all SO records by Required By Date
        data.sort((a, b) =>
            new Date(a.requiredByDate) - new Date(b.requiredByDate)
        );

    }

    var tablebody = $("#SalesOrders1 tbody");

    $(tablebody).html("");

    if (data.length === 0) {
        const noRecordsRow = `
            <tr>
                <td colspan="20" style="text-align: center; color: #888;">
                    <strong>No Records Found</strong>
                </td>
            </tr>`;

        $(tablebody).append(noRecordsRow);
    }

    for (i = 0; i < data.length; i++) {

        if (data[i].poNumber == null) {
            continue;
        }

        $(tablebody).append(
            AppUtil.ProcessTemplateData("SalesOrderRow1", data[i])
        );
    }
}


function loadSOallocation() {
    $("#preloaderblurred").show();
    api.getbulk("/WorkOrder/AllSoallocation").then((data) => {
       
        var tablebody = $("#soallocation tbody");
        $(tablebody).html("");//empty tbody
        //console.log(data);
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
            if (data[i].poNumber == null) {
                continue;
            }
            $(tablebody).append(AppUtil.ProcessTemplateData("soallocationrow", data[i]));
        }
        $("#preloaderblurred").hide();
    }).catch((error) => {
        $("#preloaderblurred").hide();
    });
}
//function GetAllSubCons() {
//    api.getbulk("/WorkOrder/GetAllSubCons").then((data) => {
//        var tablebody = $("#SalesOrders1 tbody");
//        $(tablebody).html("");//empty tbody
//        //console.log(data);
//        for (i = 0; i < data.length; i++) {
//            $(tablebody).append(AppUtil.ProcessTemplateData("SalesOrderRow1", data[i]));
//        }
//    }).catch((error) => {
//    });
//}

function loadWO() {
    $("#preloaderblurred").show();
    api.getbulk("/WorkOrder/AllWorkOrders").then((data) => {
        data = data.filter(item => item.active !== 2);
        var tablebody = $("#WorkOrder tbody");
        $(tablebody).html("");//empty tbody
                                           
        data = data.filter(item => item.status !== 8);
        //console.log(data);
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
            //data[i].strStatus = WoOrdStatus[data[i].status];
            $(tablebody).append(AppUtil.ProcessTemplateData("WorkOrderRow", data[i]));
            $("#initiateDetaileBtn").prop('disabled', false);
            $("#ConcludeProdn").prop('disabled', false);
        }
        $("#preloaderblurred").hide();
    }).catch((error) => {
        $("#preloaderblurred").hide();
    });
}

function reloadWO(reloadOption, partid) {
    api.getbulk("/WorkOrder/ReloadWo?reloadoption=" + reloadOption + "&partid=" + partid).then((data) => {
        var tablebody = $("#MulitpleWOs tbody");
        $(tablebody).html("");//empty tbody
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
        //console.log(data);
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
            //data[i].strStatus = WoOrdStatus[data[i].status];
            $(tablebody).append(AppUtil.ProcessTemplateData("MultipleWoRow", data[i]));
        }
    }).catch((error) => {
    });
}
function loadmissingdetails(data) {
    if (!Array.isArray(data)) {
        data = [data];
    }

    // Keep only records where WorkOrder is NOT created
    data = data.filter(item => item.partNo !== "WorkOrder Created");

    // If no missing details, don't show the modal
    if (data.length === 0) {
        return;
    }

    $("#missing-details").modal("show");

    var tablebody = $("#tblmissingdetails tbody");
    tablebody.html("");

    for (var i = 0; i < data.length; i++) {
        tablebody.append(
            AppUtil.ProcessTemplateData("tblmissingdetailsrow", data[i])
        );
    }
}
 
$(document).ready(function () {
    
    $('#chkP20RoutPrice').change(function () {
        if ($(this).is(':checked')) {
            var qnt = $("#P20UnitRout").val();
            $("#P20Convprice").val(qnt);
        }
    });
    //$('#select-all-checkbox').change(function () {
    //    if ($(this).is(":checked")) {
    //        $('#SalesOrders1 tbody').find('input[type="checkbox"]').prop('checked', true);
    //        $('#btnGW').prop('disabled', true);
    //        $('#btnAG').prop('disabled', false);
    //    } else {
    //        $('#SalesOrders1 tbody').find('input[type="checkbox"]').prop('checked', false);
    //        $('#btnAG').prop('disabled', true);
    //    }
    //});
    $('#SubConGridDivP3').hide();
    //function handleCheckboxChange() {
    //    var checkboxes = $("#SalesOrders1 tbody input[type='checkbox']:checked"); // Select checked checkboxes
    //    var partIdSet = new Set(); // To store unique part IDs of the selected rows

    //    // Iterate over each checked checkbox to gather unique part IDs
    //    checkboxes.each(function () {
    //        var row = $(this).closest('tr'); // Get the closest parent row of the checkbox
    //        var partId = $(row).find("td:eq(3)").text().trim(); // Extract and trim the partId from the row
    //        partIdSet.add(partId); // Add the partId to the set
    //    });

    //    // Determine the button state based on the number of selected checkboxes and unique part IDs
    //    if (checkboxes.length === 1 || partIdSet.size === 1) {
    //        $('#btnGW').prop('disabled', false); // Enable the button
    //        $('#btnAG').prop('disabled', true);
    //    }
    //    else if (checkboxes.length > 1) {
    //        $('#btnGW').prop('disabled', true); // Disable the btnGW button
    //        $('#btnAG').prop('disabled', true); // Enable the btnAG button
    //    }
    //    else {
    //        $('#btnGW').prop('disabled', true); // Disable the button
    //        $('#btnAG').prop('disabled', true);
    //    }
    //}
    function handleCheckboxChange() {

        var checkboxes = $("#SalesOrders1 tbody input[type='checkbox']:checked");

        var selectedPartIds = [];

        checkboxes.each(function () {
            var row = $(this).closest('tr');
            var partId = $(row).find("td:eq(3)").text().trim();

            selectedPartIds.push(partId);
        });

        // Count selected PartIds
        var partCounts = {};

        selectedPartIds.forEach(function (id) {
            partCounts[id] = (partCounts[id] || 0) + 1;
        });

        var uniquePartIds = Object.keys(partCounts);

        // Every selected PartId appears exactly once
        var allUnique = uniquePartIds.length === selectedPartIds.length;

        // All selected PartIds are the same and selected more than once
        var allSame = uniquePartIds.length === 1 && selectedPartIds.length > 1;

        if (allUnique && selectedPartIds.length > 0) {

            $('#btnAG').prop('disabled', false);
            $('#btnGW').prop('disabled', true);

        }
        else if (allSame) {

            $('#btnGW').prop('disabled', false);
            $('#btnAG').prop('disabled', true);

        }
        else {

            $('#btnAG').prop('disabled', true);
            $('#btnGW').prop('disabled', true);

        }
    }
    // Attach the handleCheckboxChange function to the change event of the checkboxes using event delegation
    $('#SalesOrders1 tbody').on('change', 'input[type="checkbox"]', handleCheckboxChange);

    // Optionally, trigger the event handler once to set the initial state of the button
    handleCheckboxChange();


    loadSO();
    loadWO();
    loadSOallocation();
    //$("#initiateDetailedbtn").on("click", function () {

    //});
    
    $("#btnAG").secureClick( function () {
        var checkboxes = $("#SalesOrders1 tbody input[type='checkbox']:checked"); // Select only checked checkboxes
        var selectedRowsData = {};
        var partIdMap = {};
        var SalesorderId = [];
        var WoSoRel = [];
        var WoSOMethod = {};

        checkboxes.each(function (index, checkbox) {
            var row = checkbox.parentNode.parentNode;
            var rowData = {
                salesOrderId: parseInt($(row).find("td:eq(1)").text()),
                wonumber: "",
                partId: parseInt($(row).find("td:eq(3)").text()),
                saleOrderNo: $(row).find("td:eq(4)").text(),
                partNo: $(row).find("td:eq(7)").text(),
                partType: 0,
                partlevel: ' ',
                calcWOQty: parseInt($(row).find("td:eq(8)").text()),
                planCompletionDate: $(row).find("td:eq(12)").text(),
                soComplDate: $(row).find("td:eq(12)").text()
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

        selectedRowsData = Object.values(partIdMap);

        //console.log(selectedRowsData);

        if (selectedRowsData.length === 1) {
            // Single checkbox selected, post to WOpost
            $("#preloaderblurred").show();
            return api.post("/businessaquisition/WOpost", selectedRowsData[0]).then((data) => {
                // Handle success if needed
                loadmissingdetails(data.missing);
                if (!data.created) {
                    $("#preloaderblurred").hide();
                    return;
                }

                let wo = data.created;
                loadWO();
               
                //SalesorderId.forEach(function (arr, outerIndex) {
                //    arr.forEach(function (ele, i) {
                //        if (ele === data.partId) {
                //            //WoSoRel.push([arr[i+1], data.woid]);
                //            WoSoRel.push({
                //                workOrderId: data.woid,
                //                salesOrderId: arr[i + 1]
                //            });
                //        }
                //    });
                //});
                SalesorderId.forEach(function (arr) {

                    if (arr[0] === wo.partId) {
                        WoSoRel.push({
                            workOrderId: wo.woid,
                            salesOrderId: arr[1]
                        });
                    }

                });
                console.log(WoSoRel);
                WoSOMethod = Object.values(WoSoRel);
                $.ajax({
                    type: "POST",
                    url: '/BusinessAquisition/PostWoSoRel',
                    contentType: "application/json; charset=utf-8",
                    headers: { 'Content-Type': 'application/json' },
                    data: JSON.stringify(WoSOMethod),
                    dataType: "json",
                    success: function (result) {
                        loadSO();
                        window.locationre = result.url;
                    }
                });
                $("#preloaderblurred").hide();
                //console.log(WoSOMethod);
            }).catch((error) => {
                AppUtil.HandleError("WOForm", error);
                $("#preloaderblurred").hide();
            });

        } else if (selectedRowsData.length > 1) {
            // Multiple checkboxes selected, post to MultiWOpost
            //console.log("-- multiplepostwo");
            $("#preloaderblurred").show();
            return $.ajax({
                type: "POST",
                url: '/BusinessAquisition/MultipleWOPost',
                contentType: "application/json; charset=utf-8",
                headers: { 'Content-Type': 'application/json' },
                data: JSON.stringify(selectedRowsData),
                dataType: "json",
                success: function (result) {
                    //alert(result);
                    loadmissingdetails(result.missing);
                    result.created.forEach(function (a,i) {
                        SalesorderId.forEach(function (arr, outerIndex) {
                            arr.forEach(function (ele, ind) {
                                if (ele === a.partId) {
                                    WoSoRel.push({
                                        workOrderId: a.woid,
                                        salesOrderId: arr[ind + 1]
                                    });
                                }
                            });
                        });
                    });
                    console.log(WoSoRel);
                    WoSOMethod = Object.values(WoSoRel);
                    //--
                    $.ajax({
                        type: "POST",
                        url: '/BusinessAquisition/PostWoSoRel',
                        contentType: "application/json; charset=utf-8",
                        headers: { 'Content-Type': 'application/json' },
                        data: JSON.stringify(WoSOMethod),
                        dataType: "json",
                        success: function (result) {
                            window.locationre = result.url;
                        }
                    });
                    $("#preloaderblurred").hide();
                    //--
                    window.locationre = result.url;
                    loadWO();
                   
                }, error: function (result) {
                    $("#preloaderblurred").hide();
                }
            });
            loadSO();
            //api.post("/businessaquisition/MultipleWOPost", Js).then((data) => {
            //api.post("/businessaquisition/MultipleWOPost?listworkOrdersVM="+ JSON.stringify(selectedRowsData)).then((data) => {
            // Handle success if needed
            // }).catch((error) => {
            //   AppUtil.HandleError("WOForm", error);
            //});
        } else {
            alert("Please select at least one row by checking the checkbox.");
        }
    });
   
    $("#btnGW").secureClick( function () {
        var checkboxes = $("#SalesOrders1 tbody input[type='checkbox']:checked"); // Select only checked checkboxes
        // Multiple SO selection - open combination control
        if (checkboxes.length > 1) {

            var popupSelectedRowsData = [];

            checkboxes.each(function (index, checkbox) {

                var row = checkbox.parentNode.parentNode;

                var rowData = {
                    salesOrderId: parseInt($(row).find("td:eq(1)").text()),
                    wonumber: "",
                    woNumber: "",
                    partId: parseInt($(row).find("td:eq(3)").text()),
                    saleOrderNo: $(row).find("td:eq(4)").text(),
                    partType: 0,
                    partlevel: ' ',
                    partNo: $(row).find("td:eq(7)").text(),
                    soQty: parseFloat($(row).find("td:eq(8)").text()) || 0,
                    calcWOQty: parseFloat($(row).find("td:eq(8)").text()) || 0,
                    planCompletionDate: $(row).find("td:eq(12)").text(),
                    soComplDate: $(row).find("td:eq(12)").text(),

                    customerName: $(row).find("td:eq(5)").text(),
                    woPlanDate: "",
                    qtyOnHand: parseInt($(row).find("td:eq(10)").text()) || 0,
                    combineDisabled: ""
                };

                var balanceSoQty = parseInt($(row).find("td:eq(9)").text());

                if (balanceSoQty > 0) {
                    rowData.calcWOQty = balanceSoQty;
                }

                popupSelectedRowsData.push(rowData);

            });

            // Preserve original selection
            originalSelectedSOData = JSON.parse(JSON.stringify(popupSelectedRowsData));

            // Temporary working data
            tempSelectedSOData = JSON.parse(JSON.stringify(popupSelectedRowsData));

            // Group only for identifying duplicate PartIds
            var partIdMapForPopup = {};

            tempSelectedSOData.forEach(function (item) {

                if (!partIdMapForPopup[item.partId]) {
                    partIdMapForPopup[item.partId] = [];
                }

                partIdMapForPopup[item.partId].push(item);

            });

            // Prepare combination groups
            soCombinationGroups = Object.keys(partIdMapForPopup)
                .map(function (partId) {

                    return {
                        partId: parseInt(partId),
                        salesOrders: partIdMapForPopup[partId]
                    };

                });
            soCombinationGroups.forEach(function (group) {

                group.salesOrders.sort(function (a, b) {
                    return parseSOPlanDate(a.planCompletionDate) -
                        parseSOPlanDate(b.planCompletionDate);
                });

            });

            // Load popup table
            loadSOCombinationTable();

            // Show popup
            $("#soCombinationModal").modal("show");
            

            return;
        }




        var selectedRowsData = {};
        var partIdMap = {};
        var SalesorderId = [];
        var WoSoRel = [];
        var WoSOMethod = {};

        checkboxes.each(function (index, checkbox) {
            var row = checkbox.parentNode.parentNode;
            var rowData = {
                salesOrderId: parseInt($(row).find("td:eq(1)").text()),
                wonumber: "",
                partId: parseInt($(row).find("td:eq(3)").text()),
                saleOrderNo: $(row).find("td:eq(4)").text(),
                partNo: $(row).find("td:eq(7)").text(),
                partType: 0,
                partlevel: ' ',
                calcWOQty: parseInt($(row).find("td:eq(8)").text()),
                planCompletionDate: $(row).find("td:eq(12)").text(),
                soComplDate: $(row).find("td:eq(12)").text()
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

        selectedRowsData = Object.values(partIdMap);

        //console.log(selectedRowsData);

        if (selectedRowsData.length === 1) {
            // Single checkbox selected, post to WOpost
            $("#preloaderblurred").show();
            return api.post("/businessaquisition/WOpost", selectedRowsData[0]).then((data) => {
                // Handle success if needed
                loadmissingdetails(data.missing);
                if (!data.created) {
                    $("#preloaderblurred").hide();
                    return;
                }

                let wo = data.created;
                loadWO();
                //SalesorderId.forEach(function (arr, outerIndex) {
                //    arr.forEach(function (ele, i) {
                //        if (ele === data.partId) {
                //            //WoSoRel.push([arr[i+1], data.woid]);
                //            WoSoRel.push({
                //                workOrderId: data.woid,
                //                salesOrderId: arr[i + 1]
                //            });
                //        }
                //    });
                //});
                SalesorderId.forEach(function (arr) {

                    if (arr[0] === wo.partId) {
                        WoSoRel.push({
                            workOrderId: wo.woid,
                            salesOrderId: arr[1]
                        });
                    }

                });
                //console.log(WoSoRel);
                WoSOMethod = Object.values(WoSoRel);
                return $.ajax({
                    type: "POST",
                    url: '/BusinessAquisition/PostWoSoRel',
                    contentType: "application/json; charset=utf-8",
                    headers: { 'Content-Type': 'application/json' },
                    data: JSON.stringify(WoSOMethod),
                    dataType: "json",
                    success: function (result) {
                        window.locationre = result.url;
                        loadSO();

                    }
                });
                $("#preloaderblurred").hide();
                //console.log(WoSOMethod);
            }).catch((error) => {
                AppUtil.HandleError("WOForm", error);
                $("#preloaderblurred").hide();
            });

        }

    });
   
    $('#routing').on('change', (e) => {
                const routeId = $(e.target).val();
                // make an API call to get data for select2 based on the selected studentId
        api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
            //console.log(data);
            //const uniqueData = [...new Set(data.map(item => item.stepOperation))];
            //const uniqueData = data.filter((item, index, self) =>
            //    self.findIndex((t) => t.stepOperation === item.stepOperation) === index
            //);
            const selectElement = $('#StartingOpNo');
            const selectEndOpNo = $('#EndingOpNo');
            selectElement.html("");
            $.each(data, (index, item) => {
                selectElement.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
            });
            const reversedData = data.slice().reverse();
            selectEndOpNo.html('');
            $.each(reversedData, (index, item) => {
                selectEndOpNo.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
            });
        }).catch((error) => {
            console.error(error);
        });
    });       

    //---Filtering---
    $("#ConcludeProdn").on("click", function () {
        window.location.href = "/WorkOrder";
    });
    $("#btnClear").on("click", function () {
        $("#SearchSO").val('');
        $("#SearchCustomer").val('');
        $("#SearchPO").val('');
        $("#SearchSoDateFr").val('');
        $("#SearchSoDateTo").val('');
        $("#SearchPartNo").val('');
        // loadSO();
        $("#SalesOrders1 tbody tr").show();
    });
    $("#SearchSO").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#SalesOrders1 tbody tr").filter(function () {
            $(this).toggle($(this.children[4]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#SalesOrders1 tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $("#SalesOrders1 tbody").append(noRecordsRow);
        } else {
            $("#SalesOrders1 tbody").find(".norecordsfound").remove();
        }
    });

    $("#SearchCustomer").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#SalesOrders1 tbody tr").filter(function () {
            $(this).toggle($(this.children[5]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#SalesOrders1 tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $("#SalesOrders1 tbody").append(noRecordsRow);
        } else {
            $("#SalesOrders1 tbody").find(".norecordsfound").remove();
        }
    });

    $("#SearchPO").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#SalesOrders1 tbody tr").filter(function () {
            $(this).toggle($(this.children[6]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#SalesOrders1 tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $("#SalesOrders1 tbody").append(noRecordsRow);
        } else {
            $("#SalesOrders1 tbody").find(".norecordsfound").remove();
        }
    });
    $('#chkReorderItem').on('click', function () {
        var $tableBody = $("#SalesOrders1 tbody");

        // Remove old "No Records"
        $tableBody.find(".norecordsfound").remove();

        if ($(this).is(':checked')) {

            $("#SalesOrders1 tbody tr").each(function () {
                let reorder =
                    $(this).children().eq(13).text().trim().toUpperCase();

                // show only Y
                $(this).toggle(reorder === "Y");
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
            $("#SalesOrders1 tbody tr").show();
        }
    });
    $("#chkSoPlanDt").change(function () {

        var orderByDate = $(this).is(":checked");

        bindSalesOrderGrid(orderByDate);

    });
    $("#SearchSoDateTo").on("change", function () {
        var fromDate = $("#SearchSoDateFr").val().split("/").reverse().join("-");
        var toDate = $("#SearchSoDateTo").val().split("/").reverse().join("-");
        var fromDateTimestamp = new Date(fromDate).getTime();
        var toDateTimestamp = new Date(toDate).getTime();

        if (fromDateTimestamp > toDateTimestamp) {
            alert("So Compl Dt From Is Greater Than So Compl Dt To");
            $("#SearchSoDateFr").val('');
            $("#SearchSoDateTo").val('');
            return false;
        }
        $("#SalesOrders1 tbody tr").filter(function () {
            var dateText = $(this.children[11]).text(); // assuming the date is in the 3rd column
            var tableDate = dateText.split("-").reverse().join("-");

            $(this).toggle(tableDate >= fromDate && tableDate <= toDate);
        });
        var $tableBody = $("#SalesOrders1 tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $("#SalesOrders1 tbody").append(noRecordsRow);
        } else {
            $("#SalesOrders1 tbody").find(".norecordsfound").remove();
        }
    });

    $("#SearchPartNo").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#SalesOrders1 tbody tr").filter(function () {
            $(this).toggle($(this.children[7]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#SalesOrders1 tbody");
        if ($tableBody.find("tr:visible").length === 0) {
            const noRecordsRow = `
                <tr class="norecordsfound">
                    <td colspan="20" style="text-align: center; color: #888;">
                        <strong>No Records Found</strong>
                    </td>
                </tr>`;
            $("#SalesOrders1 tbody").append(noRecordsRow);
        } else {
            $("#SalesOrders1 tbody").find(".norecordsfound").remove();
        }
    });
    
    $("#updateWO").on("click", function () {
        var planwoqty = $('#PlanWoQty').val();
        var balqtytomanufacture = $('#BalQty').val();
        var wonumber = $('#woNumber').text();
        var woid= $('#WOID').val();
        var soid = $('#SalesOrderId').val();
        var partid = $('#PartId').val();
        var WoComplDate = new Date(Date.parse($('#WoComplDate').val()));
        var formattedDate = WoComplDate.toISOString();
        var routingid = $("#routing").val();
        var startingOpNo = $("#StartingOpNo").val();
        var endingOpNo = $("#EndingOpNo").val();
        var soqty = $('#SoQty').val();
        var reqdate = $('#reqdate').val();
        var status = $('#woStatus').val();
        var selectedData = {};
        var rstDt = new Date(Date.parse($('#p1planComplDate').val()));
        const restrictDt = new Date(rstDt); // Get today's date
        var makeFromId = $("#ddlmakefrompopup1").val();
        // Check if WoComplDate is after today's date
        //if (WoComplDate < restrictDt) {
        //    alert("Please Don't enter the previous completion date.");
        //    $('#WoComplDate').val(""); // Clear the invalid date
        //    return false; // Prevent further processing if date is invalid
        //}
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

        if (planwoqty < soqty) {
            alert("Plan WO Qnty should be Greater than Or Equal To Sales Order Qnty");
            return false;
        }
        else {
            if (planwoqty > 0) {
                var rowData = {
                    woid: parseInt(woid),
                    salesOrderId: parseInt(soid),
                    wonumber: " ",
                    partId: parseInt(partid),
                    partType: 0,
                    parentlevel: '',
                    calcWOQty: parseInt(planwoqty),
                    planWOQnty: parseInt(planwoqty),
                    planCompletionDate: formattedDate,
                    routingId: parseInt(routingid),
                    startingOpNo: parseInt(startingOpNo),
                    endingOpNo: parseInt(endingOpNo),
                    status: parseInt(status),
                    input_Part_No: parseInt(makeFromId)
                };

                selectedData = rowData;
                var resultData = [];
                api.post("/businessaquisition/WOupdate", selectedData).then((data) => {
                    loadWO();
                    
                }).catch((error) => {
                    AppUtil.HandleError("WOForm", error);
                });
                $("#btnPop1Close").click();
                //api.post("/businessaquisition/WOpost", selectedData).then((data) => {
                //    resultData.push(data);
                //    var wosorel = [];
                //    var wosomethod = {};
                //    resultData.forEach(function (a, i) {
                //        wosorel.push({
                //            workOrderId: a.woid,
                //            salesOrderId: a.salesOrderId,
                //            active : 0
                //        });
                //    });
                //    //requestInProgress = false;
                //    api.getbulk("/WorkOrder/GetSoWo?workOrderId=" + woid).then((data) => {
                //        var checkboxes = $('#multipleSO .rowMCheckbox:checked');
                //        var salesOrderIds = [];
                //        checkboxes.each(function () {
                //            var row = $(this).closest('tr');
                //            var salesOrderId = row.find('td:eq(0)').text(); // or row.find('td:eq(0)').text() if salesOrderId is in the first column
                //            salesOrderIds.push(parseInt(salesOrderId));
                //        });
                //        const filteredData = data.filter((item) => salesOrderIds.includes(item.salesOrderId));
                //        filteredData.forEach(function (a, i) {
                //            wosorel.push({
                //                wosoId: a.wosoId,
                //                workOrderId: a.workOrderId,
                //                salesOrderId: a.salesOrderId,
                //                active: 2
                //            });
                //        });
                //        wosomethod = Object.values(wosorel);
                //        $.ajax({
                //            type: "POST",
                //            url: '/BusinessAquisition/PostWoSoRel',
                //            contentType: "application/json; charset=utf-8",
                //            headers: { 'Content-Type': 'application/json' },
                //            data: JSON.stringify(wosomethod),
                //            dataType: "json",
                //            success: function (result) {
                //            }
                //        });

                //        var bal = $('#BalQty').val();
                //        var woinactive = {
                //            woid: parseInt(woid),
                //            salesOrderId: parseInt(soid),
                //            wonumber: wonumber,
                //            partId: parseInt(partid),
                //            partType: 0,
                //            parentlevel: '',
                //            calcWOQty: parseInt(bal),
                //            planCompletionDate: formattedDate,
                //            routingId: parseInt(routingid),
                //            startingOpNo: parseInt(startingOpNo),
                //            endingOpNo: parseInt(endingOpNo),
                //            status: parseInt(status),
                //            active: 2
                //        };
                //        api.post("/businessaquisition/WOpost", woinactive).then((data) => {
                //            loadWO();
                //            loadWoSubCon();
                //        }).catch((error) => {
                //        });
                //    });
                //    //--
                   
                //    //$("#btnPop1Close").click();
                //}).catch((error) => {
                //    AppUtil.HandleError("WOForm", error);
                //    //console.log(error);
                //});
            } else {
                alert("Please Select atleast one!");
            }
        }
       
    });

    $('#woc-partno').on('hidden.bs.modal', function (event) {
        loadWO();
        const selectElement = $('#StartingOpNo');
        const selectEndOpNo = $('#EndingOpNo');
        selectElement.html("");
        selectEndOpNo.html('');
        $('#routing').prop('readonly', false);
        $('#routing').css('pointer-events', '');
        $('#StartingOpNo').prop('readonly', false);
        $('#StartingOpNo').css('pointer-events', '');
        $('#EndingOpNo').prop('readonly', false);
        $('#EndingOpNo').css('pointer-events', '');
    });

    $('#woc-partno').on('shown.bs.modal', function (event) {
        // Select all checkboxes in the table with the class 'rowMCheckbox'
        //var soqty = $('#SoQty').val();
        //var qntyonhand = $('#QtyOnHand').val();
        //var balqnty = soqty - qntyonhand;
        //$('#BalQty').val(balqnty);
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
        $("#dispatchDate").prop('disabled', false);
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
        var planwoqty = $('#p2PlanWOQty').val();
        var wonumber = $('#p2WoNumber').text();
        var woid = $('#p2WOid').val();
        var soid = $('#p2SalesOrderId').val();
        var partid = $('#p2PartId').val();
        var parttype = $('#p2PartType').val();
        var wostatus = $('#p2Status').val();
        var reloadOption = $('#p2ReloadOption').val();
        var WoComplDate = new Date(Date.parse($('#p2PlanComplDate').text()));
        var Compldt = $('#p2PlanComplDate').text();
        var partNo = $('#p2PartNo').text();
        var partDesc = $('#P2partdesc').text();
        var formattedDate = WoComplDate.toISOString();
        var requestInProgress = false;
        let totalQuantity = 0;
        var balsoqnty = $('#p2BalQty').val();
        var qntyOnhand = $('#p2QtyOnHand').val();
        var balmanuf = planwoqty - qntyOnhand;
        $('#p2BaltoManuf').val(balmanuf);
        //document.querySelectorAll('#MulitpleWOs tbody tr').forEach(row => {
        //    const quantity = parseInt(row.cells[1].textContent);
        //    if (!isNaN(quantity)) {
        //        totalQuantity += quantity;
        //    }
        //});
        $('#popup2Sum').val(0);
        $("#NewWoPopupBtn").hide();
        $("#popup2Sumlabel").hide();
        $("#popup2Sum").hide();
        $('input[name="radioWO"]').prop('disabled', false);
        $('input[name="equalwo"]').prop('disabled', false);
        $("#MultipleWo").prop('disabled', false);
        $("#NewWoPopupBtn").prop('disabled', false);

        var sonumber = "";

        var parentchildwo = [];

        api.get("/WorkOrder/GetSoNumber?soid=" + soid).then(async (data) => {
            //console.log(data);
            sonumber = await data.soNumber;
            $('#p2soNumber').text(sonumber);
        });

        api.getbulk("/WorkOrder/AllParentChildWos?parentWoId=" + woid).then(async (data) => {
            //console.log(data);
            var rop = "";
            $.each(data, (index, item) => {
                parentchildwo.push(item);
                rop = item.reloadOption;
            });
            if (parentchildwo.length > 0) {
                if (rop == "Manual") {
                    $('input[name="equalwo"]').prop('disabled', true);
                    $('input[name="radioWO"]').prop('disabled', true);
                    $('input[type=radio][name="radioWO"]').eq(2).prop('checked', true);
                    $('#equaldiv').hide();
                    $("#MultipleWo").prop('disabled', true);
                    $("#NewWoPopupBtn").prop('disabled', true);
                    $("#dispatchDate").prop('disabled', true);
                    $('#popup2Sum').val(planwoqty);
                }
                else {

                    $('input[name="equalwo"]').prop('disabled', true);
                    $('input[name="radioWO"]').prop('disabled', true);
                    $('input[type=radio][name="radioWO"]').eq(1).prop('checked', true);
                    $('#equaldiv').show();
                    $("#MultipleWo").prop('disabled', true);
                    $("#NewWoPopupBtn").prop('disabled', true);
                    $("#dispatchDate").prop('disabled', true);
                    $('#popup2Sum').val(planwoqty);
                    if (rop == "EQD_D") {
                        $('input[type=radio][name="equalwo"]').eq(0).prop('checked', true);
                    } else if (rop == "EQD_W") {
                        $('input[type=radio][name="equalwo"]').eq(1).prop('checked', true);
                    } else if (rop == "EQD_M") {
                        $('input[type=radio][name="equalwo"]').eq(2).prop('checked', true);
                    }

                }
                let totalQuantity = parentchildwo.reduce((acc, current) => acc + current.calcWOQty, 0);
                $('#popup2Sum').val(totalQuantity);
                var tablebody = $("#MulitpleWOs tbody");
                $(tablebody).html("");//empty tbody
                if (parentchildwo.length === 0) {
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

                for (i = 0; i < parentchildwo.length; i++) {
                    $(tablebody).append(AppUtil.ProcessTemplateData("MultipleWoRow", parentchildwo[i]));
                }
                var actualRows = parentchildwo.length;

                if (actualRows > 0) {

                    $("#recombineSection").show();

                }
                else {

                    $("#recombineSection").hide();

                }
            }
        });



        $('input[type=radio][name=radioWO]').change(function () {
            if (this.value == "1") {
                $('#equaldiv').hide();
            } else if (this.value == "2") {
                $('#equaldiv').show();
                $("#NewWoPopupBtn").hide();
                $("#popup2Sumlabel").hide();
                $("#popup2Sum").hide();

            } else if (this.value == "3") {
                $('#equaldiv').hide();
                $("#NewWoPopupBtn").show();
                $("#popup2Sumlabel").show();
                $("#popup2Sum").show();
                //$('#popup3ManualMultiple').modal('show');
                //$('#p3MsoNumber').text(sonumber);
                //$("#ManualpartNo").text(partNo);
                //$("#P3Mpartdesc").text(partDesc);
                //$("#ManualwoCompletedBy").text(Compldt);
                //$("#ManualTotalSoQty").val(planwoqty);
                //$("#ManualPlanWoQty").val(planwoqty);
                //$("#ManualWoComplDt").val(Compldt.split("-").join("-"));
                //$("#Manualwoid").val(woid);
                //$("#Manualsoid").val(soid);
                //$("#ManualpartId").val(partid);
                //$("#ManualpartType").val(parttype);
                //$("#ManualWoNumber").val(wonumber);
                //$("#ManualStatus").val(wostatus);
                //$('#ManualBalSoQty').val(balsoqnty);
                //$('#ManualQtyOnHand').val(qntyOnhand);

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
                        var tablebody = $("#MulitpleWOs tbody");
                        $(tablebody).html("");//empty tbody
                        if (noofWOCreation.length === 0) {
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

                        for (i = 0; i < noofWOCreation.length; i++) {
                            $(tablebody).append(AppUtil.ProcessTemplateData("MultipleWoRow", noofWOCreation[i]));
                        }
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
            const selectedValue = $('input[name="equalwo"]:checked').val();
            var eq = "";
            if (selectedValue == "1") {
                eq = "D";
            }
            else if (selectedValue == "2") {
                eq = "W";
            }
            else {
                eq = "M";
            }
            let result = confirm("Are You Sure You Want To Proceed?");
            if (result) {

            } else {
                return false;
            }
            //if (requestInProgress) return;
            //requestInProgress = true;
            noofWOCreation.forEach((wo) => {
                wo.partId = parseInt(partid);
                wo.salesOrderId = parseInt(soid);
                wo.parentWoId = parseInt(woid);
                wo.reloadOption = "EQD_" + eq;
            });
            var tdata = [];
            if (noofWOCreation.length > 1) {
                $.ajax({
                    type: "POST",
                    url: '/BusinessAquisition/MultipleWOPostsplit',
                    contentType: "application/json; charset=utf-8",
                    headers: { 'Content-Type': 'application/json' },
                    data: JSON.stringify(noofWOCreation),
                    dataType: "json",
                    success: function (result) {
                        //console.log(result);
                        tdata.push(...result);
                        var tablebody = $("#MulitpleWOs tbody");
                        $(tablebody).html("");//empty tbody
                        if (tdata.length === 0) {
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
                        $("#p2ParentWOId").val(woid);

                        $("#recombineDiv").show();

                        $("#recombineWO").prop("checked", false);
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
                            url: '/BusinessAquisition/PostWoSoRel',
                            contentType: "application/json; charset=utf-8",
                            headers: { 'Content-Type': 'application/json' },
                            data: JSON.stringify(wosomethod),
                            dataType: "json",
                            success: function (result) {
                                window.locationre = result.url;
                                noofWOCreation = [];
                                $("#MultipleWo").prop('disabled', true);
                                $('input[name="equalwo"]').prop('disabled', true);
                                $('input[name="radioWO"]').prop('disabled', true);
                                $('input[type=radio][name="radioWO"]').eq(1).prop('checked', true);
                                $('#equaldiv').show();
                                $("#MultipleWo").prop('disabled', true);
                                $("#NewWoPopupBtn").prop('disabled', true);
                                $("#dispatchDate").prop('disabled', true);
                                requestInProgress = false;
                                $('#popup2Sum').val(planwoqty);
                            }
                        });
                        var completedDateElement = $('#p2PlanComplDate').text();
                        var completedDate = new Date(completedDateElement.replace(/-/g, '/'));
                        var woinactive = {
                            woid: parseInt(woid),
                            salesOrderId: parseInt(soid),
                            wonumber: wonumber,
                            partId: parseInt(partid),
                            partType: parseInt(parttype),
                            parentlevel: '',
                            calcWOQty: parseInt(planwoqty),
                            planCompletionDate: formattedDate,
                            soComplDate: completedDate.toISOString(),
                            routingId: parseInt(0),
                            startingOpNo: parseInt(0),
                            endingOpNo: parseInt(0),
                            status: parseInt(1),
                            active: 2
                        };
                        api.post("/businessaquisition/WOpostUpdate", woinactive).then((data) => {
                            //console.log(data);
                            //$('#popup3').modal('hide');
                            //reloadWO(reloadOption, partid);
                            loadWO();
                        }).catch((error) => {
                        });

                    }
                });
            }


        });
    });
    

    //$('#popup3').on('shown.bs.modal', function (event) {
    //    var relatedTarget = $(event.relatedTarget);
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
    //    var partDesc = $("#p2PartNo").text();
    //    var sonumber = $("#p2soNumber").text();
    //    $("#p3soNumber").text(sonumber);
    //    $("#p3partNo").text(partno);
    //    $("#P3partdesc").text(partDesc);
    //    $("#woCompletedBy").text(planCompletionDateStr.split("-").reverse().join("-"));
    //    $("#singleTotalSoQty").val(planWOQty);
    //    $("#singlePlanWoQty").val(planWOQty);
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
    //        $("#popup3divRouting").show().addClass("row");
    //        api.getbulk("/WorkOrder/GetRoutings?manufPartId=" + parseInt(partId)).then((data) => {
    //            //console.log(data);
    //            const selectElement = $('#singleRouting');
    //            selectElement.prop("disabled", false);
    //            selectElement.html("");
    //            if (data.length === 1) {
    //                $('#singleRouting').prop('readonly', true);
    //                $('#singleRouting').css('pointer-events', 'none');
    //                $.each(data, (index, item) => {
    //                    selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);

    //                });
    //                var routeId = $('#singleRouting').val();
    //                $('#singleEndOpNo').prop('readonly', true);
    //                $('#singleEndOpNo').css('pointer-events', 'none');
    //                $('#singleStartOpNo').prop('readonly', true);
    //                $('#singleStartOpNo').css('pointer-events', 'none');
    //                api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
    //                    //console.log(data);
    //                    const selectstartElement = $('#singleStartOpNo');
    //                    const selectEndOpNo = $('#singleEndOpNo');
    //                    selectstartElement.html("");
    //                    $.each(data, (index, item) => {
    //                        selectstartElement.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
    //                    });
    //                    const reversedData = data.slice().reverse();
    //                    selectEndOpNo.html('');
    //                    $.each(reversedData, (index, item) => {
    //                        selectEndOpNo.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
    //                    });
    //                    loadWoP3SubConSIngle();
    //                }).catch((error) => {
    //                    console.error(error);
    //                });
    //                $('#ddlmakefrompopup3').empty();
    //                var altmanufpartid = partId;
    //                api.get("/masters/SortedMPMakeFromListeditwo?partId=" + altmanufpartid)
    //                    .then((data) => {
    //                        console.log(data);
    //                        var sortedMPF = data;

    //                        // REMOVE DUPLICATES
    //                        const uniqueMPF = [...new Set(sortedMPF.map(x => x.mpPartId))]
    //                            .map(mpPartId => {
    //                                return sortedMPF.find(x => x.mpPartId === mpPartId);
    //                            });

    //                        // DEFAULT OPTION
    //                        $("#ddlmakefrompopup3").append(
    //                            "<option value=''>-- Select Make From --</option>"
    //                        );

    //                        // BIND DATA
    //                        uniqueMPF.forEach(function (mpm) {

    //                            $("#ddlmakefrompopup3").append(
    //                                "<option value='" + mpm.mpPartId + "'>" +
    //                                mpm.inputPartNo + " / " + mpm.mfDescription +
    //                                "</option>"
    //                            );

    //                        });

    //                        // =========================================
    //                        // IF ONLY ONE VALUE
    //                        // AUTO SELECT + DISABLE
    //                        // =========================================

    //                        if (uniqueMPF.length === 1) {

    //                            $("#ddlmakefrompopup3").val(uniqueMPF[0].mpPartId);

    //                            $("#ddlmakefrompopup3").prop("disabled", true);

    //                        }
    //                        else {

    //                            $("#ddlmakefrompopup3").prop("disabled", false);

    //                        }

    //                    })
    //                    .catch((error) => {

    //                        AppUtil.HandleError("", error);

    //                    });



    //            } else {

    //                selectElement.append(`<option value="0">--Select--</option>`);
    //                $.each(data, (index, item) => {
    //                    selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);

    //                });
    //            }

    //        }).catch((error) => {
    //        });
    //        $('#singleStartOpNo').prop("disabled", false);
    //        $('#singleEndOpNo').prop("disabled", false);
    //        $("#SubConGridDivP3").show();
    //    }
    //    else {
    //        $("#popup3divRouting").hide();
    //        $("#SubConGridDivP3").hide();
    //        const selectElement = $('#singleRouting');
    //        selectElement.html("");
    //        selectElement.prop("disabled", true);
    //        $('#singleStartOpNo').html("").prop("disabled", true);
    //        $('#singleEndOpNo').html("").prop("disabled", true);
    //    }
        


    //});

    $('#popup3').on('hidden.bs.modal', function (event) {
        const selectElement = $('#singleStartOpNo');
        const selectEndOpNo = $('#singleEndOpNo');
        selectElement.html("");
        selectEndOpNo.html('');
        $('#singleRouting').prop('readonly', false);
        $('#singleRouting').css('pointer-events', '');
        $('#singleStartOpNo').prop('readonly', false);
        $('#singleStartOpNo').css('pointer-events', '');
        $('#singleEndOpNo').prop('readonly', false);
        $('#singleEndOpNo').css('pointer-events', '');
    });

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
        var makeFromId = $("#ddlmakefrompopup3").val();
        const woCompletedByText = $('#woCompletedBy').text().trim();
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
        //const woCompletedByText = $('#woCompletedBy').text().trim();
        //const rstDtParts = woCompletedByText.split('-');

        //const soCompletionDate = new Date(
        //    rstDtParts[2],
        //    rstDtParts[1] - 1,
        //    rstDtParts[0]
        //);

        //if (isNaN(WoComplDate.getTime())) {
        //    alert("Please Enter the WO Compl Date.");
        //    return false;
        //}

        //// Compare dates without time
        //WoComplDate.setHours(0, 0, 0, 0);
        //soCompletionDate.setHours(0, 0, 0, 0);

        //if (WoComplDate > soCompletionDate) {
        //    alert("WO Completion Date cannot be later than SO Completion Date.");

        //    var maxDate = soCompletionDate.getFullYear() + '-' +
        //        String(soCompletionDate.getMonth() + 1).padStart(2, '0') + '-' +
        //        String(soCompletionDate.getDate()).padStart(2, '0');

        //    $('#singleWoComplDt').val(maxDate);
        //    return false;
        //}
        //else {
        //    formattedDate = WoComplDate.toISOString();
        //}
         


        var balqtytomanufacture = parseInt($("#singleBalToManuf").val());

        if (planWoQty < balqtytomanufacture) {
            alert("Plan WO Qnty should be Greater than Or Equal To Bal Qty to Manufacture");
            $('#singlePlanWoQty').val(balqtytomanufacture);
            return false;
        }
        //if (planWoQty < soqty) {
        //    alert("Plan Wo Qnty Should be Greater or Equal to Total So Qnty.");
        //    return false;
        //}

        var rowData = {
            woid: parseInt(woid),
            salesOrderId: parseInt(soid),
            wonumber: wonumber,
            partId: parseInt(partid),
            partType: parseInt(parttype),
            parentlevel: '',
            calcWOQty: parseInt(planWoQty),
            planWOQnty: parseInt(planWoQty),
            planCompletionDate: formattedDate,
            routingId: parseInt(routingid),
            startingOpNo: parseInt(startingOpNo),
            endingOpNo: parseInt(endingOpNo),
            reloadOption: reloadOption,
            status: parseInt(status),
            input_Part_No: parseInt(makeFromId)
        };

        api.post("/businessaquisition/WOpostUpdate", rowData).then((data) => {
            //console.log(data);
            $('#popup3').modal('hide');
           // loadWoP3SubConSIngle();
           // reloadWO(reloadOption, partid);
        }).catch((error) => {
        });

    });

    $('#popup3ManualMultiple').on('shown.bs.modal', function (event) {
        var partType = $("#ManualpartType").val();
        var partId = $("#ManualpartId").val();
        var totalsoqnty = $('#ManualTotalSoQty').val();
        var balSoqnty = $('#ManualBalSoQty').val();
        var QntyOnhand = $('#ManualQtyOnHand').val();
        var balmanuf = totalsoqnty - QntyOnhand;
        $('#ManualBalToManuf').val(balmanuf);
        $('#ManualNoofWoReleased').val(0);
        $('#ManualSumWoQnty').val(0);
        $('#ManualBalWoQty').val(0);
        if (partType == "1") {
            $("#popup3ManualdivRouting").show().addClass("row");
            api.getbulk("/WorkOrder/GetRoutings?manufPartId=" + parseInt(partId)).then((data) => {
                //console.log(data);
                const selectElement = $('#ManualRouting');
                selectElement.prop("disabled", false);
                selectElement.html("");
                if (data.length === 1) {
                    $('#ManualRouting').prop('readonly', true);
                    $('#ManualRouting').css('pointer-events', 'none');
                    $.each(data, (index, item) => {
                        selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);

                    });
                    var routeId = $('#ManualRouting').val();
                    $('#ManualStartOpNo').prop('readonly', true);
                    $('#ManualStartOpNo').css('pointer-events', 'none');
                    $('#ManualEndOpNo').prop('readonly', true);
                    $('#ManualEndOpNo').css('pointer-events', 'none');
                    api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
                        //console.log(data);
                        const selectstartElement = $('#ManualStartOpNo');
                        const selectEndOpNo = $('#ManualEndOpNo');
                        selectstartElement.html("");
                        $.each(data, (index, item) => {
                            selectstartElement.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
                        });
                        const reversedData = data.slice().reverse();
                        selectEndOpNo.html('');
                        $.each(reversedData, (index, item) => {
                            selectEndOpNo.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
                        });
                    }).catch((error) => {
                        console.error(error);
                    });
                } else {

                selectElement.append(`<option value="0">--Select--</option>`);
                $.each(data, (index, item) => {
                    selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);
                   
                });
                }
               
            }).catch((error) => {
            });
            $('#ManualStartOpNo').prop("disabled", false);
            $('#ManualEndOpNo').prop("disabled", false);
        }
        else {
            $("#popup3ManualdivRouting").hide();
            const selectElement = $('#routing');
            selectElement.html("");
            selectElement.prop("disabled", true);
            $('#ManualStartOpNo').html("").prop("disabled", true);
            $('#ManualEndOpNo').html("").prop("disabled", true);
        }
    });

    $('#ManualRouting').on('change', (e) => {
        const routeId = $(e.target).val();
        // make an API call to get data for select2 based on the selected studentId
        api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
            //console.log(data);
            //const uniqueData = [...new Set(data.map(item => item.stepOperation))];
            const uniqueData = data.filter((item, index, self) =>
                self.findIndex((t) => t.stepOperation === item.stepOperation) === index
            );
            const selectElement = $('#ManualStartOpNo');
            const selectEndOpNo = $('#ManualEndOpNo');
            selectElement.html("");
            $.each(uniqueData, (index, item) => {
                selectElement.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
            });
            const reversedData = uniqueData.slice().reverse();
            selectEndOpNo.html('');
            $.each(reversedData, (index, item) => {
                selectEndOpNo.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
            });
        }).catch((error) => {
            //console.error(error);
        });
    });

    $('#popup3ManualMultiple').on('hidden.bs.modal', function (event) {
        var $modal = $(this);
        //$modal.find('button[id=ManualSaveWo]').unbind('click');
        $('#ManualRouting').prop('readonly', false);
        $('#ManualRouting').css('pointer-events', '');
        $('#ManualStartOpNo').prop('readonly', false);
        $('#ManualStartOpNo').css('pointer-events', '');
        $('#ManualEndOpNo').prop('readonly', false);
        $('#ManualEndOpNo').css('pointer-events', '');
        const selectElement = $('#ManualStartOpNo');
        const selectEndOpNo = $('#ManualEndOpNo');
        selectElement.html("");
        selectEndOpNo.html('');
    });

    $("#ManualSaveWo").on("click", function () {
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
            alert("Wo Complition Date Should Be Greater Than Current Complition Date");
            return false;
            // or display an error message to the user
        } else {
            formattedDate = WoComplDate.toISOString();
        }

        if (planWoQty < soqty) {
            alert("Plan Wo Qnty Should be Greater or Equal to So Total So Qnty.");
            return false;
        }

        var rowData = {
            parentWoId: parseInt(woid),
            salesOrderId: parseInt(soid),
            wonumber:"",
            partId: parseInt(partid),
            partType: parseInt(parttype),
            parentlevel: '',
            calcWOQty: parseInt(planWoQty),
            planWOQty: parseInt(planWoQty),
            reloadOption: "Manual",
            planCompletionDate: formattedDate,
            soComplDate: restrictDt,
            routingId: parseInt(routingid),
            startingOpNo: parseInt(startingOpNo),
            endingOpNo: parseInt(endingOpNo),
            status: parseInt(wostatus)
        };

        api.post("/businessaquisition/WOpost", rowData).then((data) => {
            //console.log(data);
            resultData.push(data);
            $('#popup3ManualMultiple').modal('hide');
            //$('#popup2Sum').val(planwoqty);
            var tablebody = $("#MulitpleWOs tbody");
            $(tablebody).html("");//empty tbody
            if (resultData.length === 0) {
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

            for (i = 0; i < resultData.length; i++) {
                $(tablebody).append(AppUtil.ProcessTemplateData("MultipleWoRow", resultData[i]));
            }
            $('input[name="equalwo"]').prop('disabled', true);
            $('input[name="radioWO"]').prop('disabled', true);
            $('input[type=radio][name="radioWO"]').eq(2).prop('checked', true);
            $('#equaldiv').hide();
            $("#MultipleWo").prop('disabled', true);
            $("#NewWoPopupBtn").prop('disabled', true);
            $("#dispatchDate").prop('disabled', true);
            $('#popup2Sum').val(planwoqty);
            var wosorel = [];
            var wosomethod = {};
            resultData.forEach(function (a, i) {
                wosorel.push({
                    workOrderId: a.woid,
                    salesOrderId: a.salesOrderId
                });
            });
            //requestInProgress = false;
            wosomethod = Object.values(wosorel);
            //--
            $.ajax({
                type: "POST",
                url: '/BusinessAquisition/PostWoSoRel',
                contentType: "application/json; charset=utf-8",
                headers: { 'Content-Type': 'application/json' },
                data: JSON.stringify(wosomethod),
                dataType: "json",
                success: function (result) {
                    //window.locationre = result.url;
                    //noofWOCreation = [];
                    //$("#MultipleWo").prop('disabled', true);
                    //$('input[name="equalwo"]').prop('disabled', true);
                    //$('input[name="radioWO"]').prop('disabled', true);
                    //$('input[type=radio][name="radioWO"]').eq(1).prop('checked', true);
                    //$('#equaldiv').show();
                    //$("#MultipleWo").prop('disabled', true);
                    //$("#NewWoPopupBtn").prop('disabled', true);
                    //$("#dispatchDate").prop('disabled', true);
                    //requestInProgress = false;
                }
            });
            var woinactive = {
                woid: parseInt(woid),
                salesOrderId: parseInt(soid),
                wonumber: wonumber,
                partId: parseInt(partid),
                partType: parseInt(parttype),
                parentlevel: '',
                calcWOQty: parseInt(planwoqty),
                planCompletionDate: formattedDate,
                routingId: parseInt(0),
                startingOpNo: parseInt(0),
                endingOpNo: parseInt(0),
                status: parseInt(1),
                active: 2
            };
            api.post("/businessaquisition/WOpost", woinactive).then((data) => {
                //console.log(data);
                //$('#popup3').modal('hide');
                //reloadWO(reloadOption, partid);
                loadWO();
            }).catch((error) => {
            });
        }).catch((error) => {
        });

    });

    $("#NewWoPopupBtn").on("click", function () {
        var planwoqty = $('#p2totalSoQty').val();
        var wonumber = $('#p2WoNumber').text();
        var sonumber = $('#p2soNumber').text();
        var woid = $('#p2WOid').val();
        var soid = $('#p2SalesOrderId').val();
        var partid = $('#p2PartId').val();
        var parttype = $('#p2PartType').val();
        var wostatus = $('#p2Status').val();
        var WoComplDate = new Date(Date.parse($('#p2PlanComplDate').text()));
        var Compldt = $('#p2PlanComplDate').text();
        var partNo = $('#p2PartNo').text();
        var partDesc = $('#P2partdesc').text();
        var formattedDate = WoComplDate.toISOString();
        var balsoqnty = $('#p2BalQty').val();
        var qntyOnhand = $('#p2QtyOnHand').val();

        $('#popup3NewWo').modal('show');
        $("#NewpartNo").text(partNo);
        $("#P3Npartdesc").text(partDesc);
        $("#p3NsoNumber").text(sonumber);
        $("#NewwoCompletedBy").text(Compldt);
        $("#NewTotalSoQty").val(planwoqty);
        $("#NewPlanWoQty").val(planwoqty);
        $("#Newwoid").val(woid);
        $("#Newsoid").val(soid);
        $("#NewpartId").val(partid);
        $("#NewpartType").val(parttype);
        $("#NewWoStatus").val(wostatus);
        $("#NewWoNumber").val(wonumber);
        $("#NewBalSoQty").val(balsoqnty);
        $("#NewQtyOnHand").val(qntyOnhand);
        $("#NewWoComplDt").val(Compldt.split("-").join("-"));
        document.getElementById("NewSaveWo").textContent = "Generate WO";
    });

    $("#NewSaveWo").on("click", function () {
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
        var sreloadOption = $("#p3NReloadOption").val();
        var reloadOpt = "New";
        var resultData = [];
        var woCompletedByText = new Date(Date.parse($('#NewwoCompletedBy').text()));
        var makeFromId = $("#ddlmakefrompopup3New").val();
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

            $('#NewWoComplDt').val($('#NewwoCompletedBy').text().trim());
            return false;
        }
        else {
            formattedDate = WoComplDate.toISOString();
        }
        //const restrictDt = new Date(rstDt);
        ////if (planWoQty < soqty) {
        ////    alert("Plan Wo Qnty Should be Greater or Equal to So Total So Qnty.");
        ////    return false;
        ////}
        //if (WoComplDate < restrictDt) {
        //    alert("Wo Complition Date Should Be Greater Than Current Complition Date");
        //    return false;
        //    // or display an error message to the user
        //} else {
        //    formattedDate = WoComplDate.toISOString();
        //}
        //if (sreloadOption) {
        //    reloadOpt = sreloadOption;
        //}
        var rowData = {
            parentWoId: parseInt(woid),
            salesOrderId: parseInt(soid),
            wonumber: '',
            partId: parseInt(partid),
            partType: parseInt(parttype),
            parentlevel: '',
            calcWOQty: parseInt(planWoQty),
            planWOQty: parseInt(planWoQty),
            planCompletionDate: formattedDate,
            reloadOption: 'Manual',
            routingId: parseInt(routingid),
            startingOpNo: parseInt(startingOpNo),
            endingOpNo: parseInt(endingOpNo),
            status: parseInt(wostatus),
            input_Part_No: parseInt(makeFromId)
        };

        api.post("/businessaquisition/WOManualMultiplepost", rowData).then((data) => {
            //console.log(data);
            $('#popup3NewWo').modal('hide');
            loadmanualSplitWOs(rowData.parentWoId)
            //resultData.push(data);
            ////$('#popup3NewWo').modal('hide');
            //var tablebody = $("#MulitpleWOs tbody");
            //$(tablebody).html("");//empty tbody
            //if (resultData.length === 0) {
            //    // 2. Insert the "No Records Found" row
            //    // We assume a standard table has a 6-column span (adjust 'colspan' as needed for your table)
            //    const noRecordsRow = `
            //    <tr>
            //        <td colspan="20" style="text-align: center; color: #888;">
            //            <strong>No Records Found</strong>
            //        </td>
            //    </tr>`;
            //    $(tablebody).append(noRecordsRow);
            //}

            //for (i = 0; i < resultData.length; i++) {
            //    $(tablebody).append(AppUtil.ProcessTemplateData("MultipleWoRow", resultData[i]));
            //}
            //loadWO();
            //loadWoP3SubConNew();
        }).catch((error) => {
        });

    });

    $('#NewRouting').on('change', (e) => {
        const routeId = $(e.target).val();
        api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
            //console.log(data);
            //const uniqueData = [...new Set(data.map(item => item.stepOperation))];
            //const uniqueData = data.filter((item, index, self) =>
            //    self.findIndex((t) => t.stepOperation === item.stepOperation) === index
            //);
            const selectElement = $('#NewStartOpNo');
            const selectEndOpNo = $('#NewEndOpNo');
            selectElement.html("");
            $.each(data, (index, item) => {
                selectElement.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
            });
            const reversedData = data.slice().reverse();
            selectEndOpNo.html('');
            $.each(reversedData, (index, item) => {
                selectEndOpNo.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
            });
        }).catch((error) => {
            //console.error(error);
        });

    });
    $('#popup3NewWo').on('hidden.bs.modal', function (event) {
        var $modal = $(this);
        //$modal.find('button[id=ManualSaveWo]').unbind('click');
        $('#NewRouting').prop('readonly', false);
        $('#NewRouting').css('pointer-events', '');
        $('#NewStartOpNo').prop('readonly', false);
        $('#NewStartOpNo').css('pointer-events', '');
        $('#NewEndOpNo').prop('readonly', false);
        $('#NewEndOpNo').css('pointer-events', '');
        const selectElement = $('#NewStartOpNo');
        const selectEndOpNo = $('#NewEndOpNo');
        selectElement.html("");
        selectEndOpNo.html('');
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
        var partType = $("#NewpartType").val();
        var partId = $("#NewpartId").val();

        if (partType == "1") {
            //api.getbulk("/WorkOrder/GetRoutings?manufPartId=" + parseInt(partId)).then((data) => {
            //    //console.log(data);
            //    const selectElement = $('#NewRouting');
            //    selectElement.prop("disabled", false);
            //    $.each(data, (index, item) => {
            //        selectElement.html("");
            //        selectElement.append(`<option value="0">--Select--</option>`);
            //        selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);
            //    });
            //}).catch((error) => {
            //});
            //$('#NewStartOpNo').prop("disabled", false);
            //$('#NewEndOpNo').prop("disabled", false);
            //-----new 
            $("#popup3NewdivRouting").show().addClass("row");
            $("#SubConGridDivP3").hide();
            api.getbulk("/WorkOrder/GetRoutings?manufPartId=" + parseInt(partId)).then((data) => {
                //console.log(data);
                const selectElement = $('#NewRouting');
                selectElement.prop("disabled", false);
                selectElement.html("");
                if (data.length === 1) {
                    $('#NewRouting').prop('readonly', true);
                    $('#NewRouting').css('pointer-events', 'none');
                    $.each(data, (index, item) => {
                        selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);

                    });
                    var routeId = $('#NewRouting').val();
                    $('#NewStartOpNo').prop('readonly', true);
                    $('#NewStartOpNo').css('pointer-events', 'none');
                    $('#NewEndOpNo').prop('readonly', true);
                    $('#NewEndOpNo').css('pointer-events', 'none');
                    api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
                        //console.log(data);
                        const selectstartElement = $('#NewStartOpNo');
                        const selectEndOpNo = $('#NewEndOpNo');
                        selectstartElement.html("");
                        $.each(data, (index, item) => {
                            selectstartElement.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
                        });
                        const reversedData = data.slice().reverse();
                        selectEndOpNo.html('');
                        $.each(reversedData, (index, item) => {
                            selectEndOpNo.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
                        });
                        loadWoP3SubConNew();
                    }).catch((error) => {
                        console.error(error);
                    });
                } else {

                    selectElement.append(`<option value="0">--Select--</option>`);
                    $.each(data, (index, item) => {
                        selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);

                    });
                }
                $("#ddlmakefrompopup3New").empty();
                var altmanufpartid = partId;
                api.get("/masters/SortedMPMakeFromListeditwo?partId=" + altmanufpartid)
                    .then((data) => {
                        //console.log(data);
                        var sortedMPF = data;

                        // REMOVE DUPLICATES
                        const uniqueMPF = [...new Set(sortedMPF.map(x => x.mpPartId))]
                            .map(mpPartId => {
                                return sortedMPF.find(x => x.mpPartId === mpPartId);
                            });

                        // DEFAULT OPTION
                        $("#ddlmakefrompopup3New").append(
                            "<option value=''>-- Select Make From --</option>"
                        );

                        // BIND DATA
                        uniqueMPF.forEach(function (mpm) {

                            $("#ddlmakefrompopup3New").append(
                                "<option value='" + mpm.mpPartId + "'>" +
                                mpm.inputPartNo + " / " + mpm.mfDescription +
                                "</option>"
                            );

                        });

                        // =========================================
                        // IF ONLY ONE VALUE
                        // AUTO SELECT + DISABLE
                        // =========================================

                        if (uniqueMPF.length === 1) {

                            $("#ddlmakefrompopup3New").val(uniqueMPF[0].mpPartId);

                            $("#ddlmakefrompopup3New").prop("disabled", true);

                        }
                        else {

                            $("#ddlmakefrompopup3New").prop("disabled", false);

                        }

                    })
                    .catch((error) => {

                        AppUtil.HandleError("", error);

                    });
            }).catch((error) => {
            });
            $('#NewStartOpNo').prop("disabled", false);
            $('#NewEndOpNo').prop("disabled", false);
        }
        else {
            $("#popup3NewdivRouting").hide();
            $("#SubConGridDivP3").hide();
            const selectElement = $('#NewRouting');
            selectElement.html("");
            selectElement.prop("disabled", true);
            $('#NewStartOpNo').html("").prop("disabled", true);
            $('#NewStartOpNo').html("").prop("disabled", true);
        }
    });
    $('#popup7').on('hidden.bs.modal', function (event) {
        var $modal = $(this);
        //$modal.find('button[id=ManualSaveWo]').unbind('click');
        $('#popup7Routing').prop('readonly', false);
        $('#popup7Routing').css('pointer-events', '');
        $('#popup7StartingOpNo').prop('readonly', false);
        $('#popup7StartingOpNo').css('pointer-events', '');
        $('#popup7EndingOpNo').prop('readonly', false);
        $('#popup7EndingOpNo').css('pointer-events', '');
        const selectElement = $('#popup7StartingOpNo');
        const selectEndOpNo = $('#popup7EndingOpNo');
        selectElement.html("");
        selectEndOpNo.html('');
    });
    $('#popup7').on('shown.bs.modal', function (event) {
        //var formattedDate = planCompletionDateStr.split("-").reverse().join("-");
        LoadPartsExist();
        var P20DelQnty = document.getElementById('popup7WoComplDt');
        P20DelQnty.style.border = '';
        var popup7BuildToStockQnty = document.getElementById('popup7BuildToStockQnty');
        popup7BuildToStockQnty.style.border = '';
        $("#SubConGridDivP7").hide();
    });

    $('#popup7Routing').on('change', (e) => {
        const routeId = $(e.target).val();
        // make an API call to get data for select2 based on the selected studentId
        //api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
        //    //console.log(data);
        //    const selectElement = $('#popup7StartingOpNo');
        //    const selectEndOpNo = $('#popup7EndingOpNo');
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
            //const uniqueData = data.filter((item, index, self) =>
            //    self.findIndex((t) => t.stepOperation === item.stepOperation) === index
            //);
            const selectElement = $('#popup7StartingOpNo');
            const selectEndOpNo = $('#popup7EndingOpNo');
            selectElement.html("");
            $.each(data, (index, item) => {
                selectElement.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
            });
            const reversedData = data.slice().reverse();
            selectEndOpNo.html('');
            $.each(reversedData, (index, item) => {
                selectEndOpNo.append(`<option value="${item.stepId}">${item.stepNumber}</option>`);
            });
        }).catch((error) => {
            //console.error(error);
        });
    });

    $("#popup7SaveWo").on("click", function () {
        var woid = parseInt(0);
        var soid = parseInt($("#Popup7soid").val());
        var partid = parseInt($("#Popup7partId").val());
        var parttype = parseInt($("#Popup7partType").val());
        var wostatus = parseInt($("#Popup7WoStatus").val());
        var planWoQty = parseInt($("#popup7BuildToStockQnty").val());
        //var soqty = parseInt($("#NewTotalSoQty").val());
        var wonumber = $("#popup7WoNumber").text();
        var WoComplDate = new Date(Date.parse($('#popup7WoComplDt').val()));
        var routingid = $("#popup7Routing").val();
        var startingOpNo = $("#popup7StartingOpNo").val();
        var endingOpNo = $("#popup7EndingOpNo").val();
        var makeFromId = $("#ddlMakeFromPopup7").val();
        var WoSoRel = [];
        var WoSOMethod = {};
        if (!routingid || parseInt(routingid) === 0) {
            alert("Please select Routing.");
            return false;
        }

        if (!makeFromId || parseInt(makeFromId) === 0) {
            alert("Make From is not available for the selected Routing.");
            return false;
        }
        if (planWoQty.length <= 0 || parseInt(planWoQty) == 0 ) {
            var newNamevalidate = document.getElementById('popup7BuildToStockQnty');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var P20DelQnty = document.getElementById('popup7BuildToStockQnty');
            P20DelQnty.style.border = '';
        }
        if (WoComplDate.length <= 0) {
            var newNamevalidate = document.getElementById('popup7WoComplDt');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var P20DelQnty = document.getElementById('popup7WoComplDt');
            P20DelQnty.style.border = '';
            var formattedDate = WoComplDate.toISOString();
        }
        const currentDate = new Date();
        const userDate = new Date(WoComplDate);
        //const lessDate = new Date(P10DateReqd);
        if (userDate < currentDate ) {
            alert('Please Enter A Date Greater Than Today\'s Date.');
            $("#popup7WoComplDt").val('');
            return;
        }
        var rowData = {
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
            buildToStock: 'Y',
            input_Part_No: makeFromId
        };

        api.post("/businessaquisition/WOpost", rowData).then((data) => {
            //console.log(data);
            WoSoRel.push({
                workOrderId: data.woid,
                salesOrderId: parseInt(soid)
            });
            WoSOMethod = Object.values(WoSoRel);
            $.ajax({
                type: "POST",
                url: '/BusinessAquisition/PostWoSoRel',
                contentType: "application/json; charset=utf-8",
                headers: { 'Content-Type': 'application/json' },
                data: JSON.stringify(WoSOMethod),
                dataType: "json",
                success: function (result) {
                    window.locationre = result.url;
                }
            });
            $("#popup7WoNumber").text(data.woNumber);
            $('#Popup7woid').val(data.woid);
            loadWO();
            loadWoP7SubCon();
        }).catch((error) => {
        });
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
        var woid = relatedTarget.data("workorderid");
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
        if (woid === 1) {
            //var planwoqty = $('#SoQty').val();
            var orgwoid = $('#Popup20Woid').val();
            var routingId = $('#routing').val();
            var WoComplDate = $('#WoComplDate').val();
            var partNo = $('#partNo').text();
            var P1partdesc = $('#P1partdesc').text();
            var NewStartOpNoText = $("#StartingOpNo option:selected").text();
            var NewStartOpNo = $("#StartingOpNo").val();
            GetAllSubCons(orgwoid);
            $("#P20DelQnty").val(planwoqty);
            $("#P20WoQnty").val(planwoqty);
            $("#P20DateReqd").val(WoComplDate);
            $("#popup20PartNo").text(partNo);
            $("#P20partdesc").text(P1partdesc);
            $("#P20OpnoSpan").text(NewStartOpNoText);
            //$("#Popup20Woid").text(orgwoid);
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
                var edata = data.filter(item => item.partNo == partNo);
                api.get("/WorkOrder/GetManufPart?routingId=" + edata[0].partId).then((pdata) => {
                    var epdata = pdata;
                    $("#P20Convprice").val(epdata.priceSettledwithCustomer_INR);
                    $("#P20UnitRout").val(epdata.priceSettledwithCustomer_INR);
                });
            });
        }else if (woid == "3N") {
            var subqnt = $("#NewPlanWoQty").val();
            var reqddate = $("#NewWoComplDt").val();
            var NewRouting = $("#NewRouting").val();
            var NewStartOpNo = $("#NewStartOpNo").val();
            var NewStartOpNoText = $("#NewStartOpNo option:selected").text();
            var NewpartNo = $("#NewpartNo").text();
            var P3Npartdesc = $("#P3Npartdesc").text();
            var Newwoid = $("#Newwoid").val();
            GetAllSubCons(Newwoid);
            $("#P20DelQnty").val(planwoqty);
            $("#P20WoQnty").val(planwoqty);
            $("#P20DateReqd").val(reqddate);
            $("#Popup20Woid").val(Newwoid);
            $("#popup20PartNo").text(NewpartNo);
            $("#P20partdesc").text(P3Npartdesc);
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
                var edata = data.filter(item => item.partNo == NewpartNo);
                api.get("/WorkOrder/GetManufPart?routingId=" + edata[0].partId).then((pdata) => {
                    var epdata = pdata;
                    $("#P20Convprice").val(epdata.priceSettledwithCustomer_INR);
                    $("#P20UnitRout").val(epdata.priceSettledwithCustomer_INR);
                });
            });
        } else if (woid == "3S") {
            var subqnt = $("#singlePlanWoQty").val();
            var reqddate = $("#singleWoComplDt").val();
            var NewRouting = $("#singleRouting").val();
            var NewStartOpNo = $("#singleStartOpNo").val();
            var NewStartOpNoText = $("#singleStartOpNo option:selected").text();
            var NewpartNo = $("#p3partNo").text();
            var P3Npartdesc = $("#P3partdesc").text();
            var Newwoid = $("#woid").val();
            GetAllSubCons(Newwoid);
            $("#P20DelQnty").val(planwoqty);
            $("#P20WoQnty").val(planwoqty);
            $("#P20DateReqd").val(reqddate);
            $("#Popup20Woid").val(Newwoid);
            $("#popup20PartNo").text(NewpartNo);
            $("#P20partdesc").text(P3Npartdesc);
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
                var edata = data.filter(item => item.partNo == NewpartNo);
                api.get("/WorkOrder/GetManufPart?routingId=" + edata[0].partId).then((pdata) => {
                    var epdata = pdata;
                    $("#P20Convprice").val(epdata.priceSettledwithCustomer_INR);
                    $("#P20UnitRout").val(epdata.priceSettledwithCustomer_INR);
                });
            });
        } else if (woid == 7) {
            var subqnt = $("#popup7WoQnty").val();
            var reqddate = $("#popup7WoComplDt").val();
            var NewRouting = $("#popup7Routing").val();
            var NewStartOpNo = $("#popup7StartingOpNo").val();
            var NewStartOpNoText = $("#popup7StartingOpNo option:selected").text();
            var partnos = $("#popup7PartNoField").val();
            var partarry = partnos.split('/');
            var NewpartNo = partarry[0];
            var P3Npartdesc = partarry[1];
            var Newwoid = $("#Popup7woid").val();
            if (Newwoid === "" || Newwoid === 0) {
                alert("Please Genearate The WO.");
                $("#popup20").modal("hide");
                return false;
            }
            GetAllSubCons(Newwoid);
            $("#P20DelQnty").val(planwoqty);
            $("#P20WoQnty").val(planwoqty);
            $("#P20DateReqd").val(reqddate);
            $("#Popup20Woid").val(Newwoid);
            $("#popup20PartNo").text(NewpartNo);
            $("#P20partdesc").text(P3Npartdesc);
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
                var edata = data.filter(item => item.partNo == NewpartNo);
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
        if (P20AgrDate.length <= 0 ) {
            var newNamevalidate = document.getElementById('P20AgrDate');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var P20DelQnty = document.getElementById('P20AgrDate');
            P20DelQnty.style.border = '';
        }
        if (P20AddnInfo.length <= 0 ) {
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
        if (userDate < currentDate || userDate > lessDate) {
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

    $("#baeppn").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#tbl-ba-existingparts tbody tr").filter(function () {
            $(this).toggle($(this.children[1]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#tbl-ba-existingparts tbody");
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

    $("#btnExistBtn").on("click", function () {
        $("#ba_existing-part").modal("show");
    });
    $("#baeppd").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#tbl-ba-existingparts tbody tr").filter(function () {
            $(this).toggle($(this.children[2]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#tbl-ba-existingparts tbody");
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

});
document.addEventListener('DOMContentLoaded', function () {
    tippy('#btnExistBtn', {
        content: 'Search Part No',
        placement: 'top',
    });
});

function LoadPartsExist() {

    if (ba_masterparts.length > 0) {
        var tablebody = $("#tbl-ba-existingparts tbody");
        $(tablebody).html("");//empty tbody
        let i = 0;
        if (ba_masterparts.length > 0) {
            ba_masterparts = ba_masterparts.filter(item =>
                item.masterPartType === "ManufacturedPart" ||
                item.masterPartType === "Assembly"
            );
            if (ba_masterparts.length === 0) {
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
            for (i = 0; i < ba_masterparts.length; i++) {
                $(tablebody).append(AppUtil.ProcessTemplateDataNew("BAParts", ba_masterparts[i], i));
            }
        }
    }
    else {
        api.get("/masters/masterparts").then((data) => {
            ba_masterparts = data;
            var tablebody = $("#tbl-ba-existingparts tbody");
            $(tablebody).html("");//empty tbody
            let i = 0;

            if (ba_masterparts.length === 0) {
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
            if (ba_masterparts.length > 0) {
                ba_masterparts = ba_masterparts.filter(item =>
                    item.masterPartType === "ManufacturedPart" ||
                    item.masterPartType === "Assembly"
                );
                for (i = 0; i < ba_masterparts.length; i++) {
                    $(tablebody).append(AppUtil.ProcessTemplateDataNew("BAParts", ba_masterparts[i], i));
                }
            }
        }).catch((error) => {
        });
    }
}
function showLoadingScreen() {
    document.getElementById('preloader').style.display = 'block';
    document.getElementById('status').style.display = 'block';
    $.ajax({
        type: "POST",
        url: '/WorkOrder/ProcPlan2',
        success: function (data) {
            document.getElementById('preloader').style.display = 'none';
            document.getElementById('status').style.display = 'none';
            window.location.href = '/D%231@122P%20I%255$3T%20I';
        }
    });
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
              
    //        }
    //    }
    //});
    $("#popup7PartNoField").val(data[selval].partNo + "/" + data[selval].description);
    $("#Popup7partId").val(data[selval].partId);
    api.getbulk("/WorkOrder/AllSalesOrders").then((sodata) => {
       
        sodata = sodata.filter(item => item.partId === partId && item.status !== 6);
        
        //$("#popup7SoQnty").val(sodata[0].requiredQuantity);
        //$("#Popup7soid").val(sodata[0].salesOrderId);
        if (sodata.length > 0) {
            $("#popup7SoQnty").val(sodata[0].requiredQuantity);
            $("#Popup7soid").val(sodata[0].salesOrderId);
        }
        else {
            $("#popup7SoQnty").val(0);
            $("#Popup7soid").val(0);
        }
        api.getbulk("/WorkOrder/AllWorkOrders").then((wodata) => {
           
            wodata = wodata.filter(item => item.partId === partId);
            if (wodata.length > 0) {
                $("#popup7WoQnty").val(wodata[0].calcWOQty);
            }
            else {
                $("#popup7WoQnty").val(0);
            }
            
            console.log("5. About to load routing");
            if (data[selval].masterPartType == "Assembly") {
                $("#Popup7partType").val(2);

                $("#SubConGridDivP7").hide();
                $("#popup7divRouting").hide();
                const selectElement = $('#popup7Routing');
                selectElement.html("");
                selectElement.prop("disabled", true);
                $('#popup7StartingOpNo').html("").prop("disabled", true);
                $('#popup7EndingOpNo').html("").prop("disabled", true);
            }
            else {
                $("#Popup7partType").val(1);
                $("#popup7divRouting").show().addClass("row");
                $("#SubConGridDivP7").hide();
               
                api.getbulk("/WorkOrder/GetRoutings?manufPartId=" + parseInt(partId)).then((data) => {

                    console.log("Routings:", data);

                    const selectElement = $('#popup7Routing');

                    selectElement.prop("disabled", false);
                    selectElement.html("");

                    if (data.length === 1) {

                        $('#popup7Routing').prop('readonly', true);
                        $('#popup7Routing').css('pointer-events', 'none');

                        $.each(data, (index, item) => {
                            selectElement.append(
                                `<option value="${item.routingId}">${item.routingName}</option>`
                            );
                        });

                        var routeId = $('#popup7Routing').val();

                        $('#popup7StartingOpNo').prop('readonly', true);
                        $('#popup7StartingOpNo').css('pointer-events', 'none');

                        $('#popup7EndingOpNo').prop('readonly', true);
                        $('#popup7EndingOpNo').css('pointer-events', 'none');


                        // LOAD ROUTING STEPS
                        api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId)
                            .then((steps) => {

                                console.log("Routing Steps:", steps);

                                const selectstartElement = $('#popup7StartingOpNo');
                                const selectEndOpNo = $('#popup7EndingOpNo');

                                selectstartElement.html("");
                                selectEndOpNo.html("");

                                $.each(steps, (index, item) => {

                                    selectstartElement.append(
                                        `<option value="${item.stepId}">${item.stepNumber}</option>`
                                    );

                                });

                                const reversedData = steps.slice().reverse();

                                $.each(reversedData, (index, item) => {

                                    selectEndOpNo.append(
                                        `<option value="${item.stepId}">${item.stepNumber}</option>`
                                    );

                                });

                                loadWoP7SubCon();

                            })
                            .catch((error) => {
                                console.error("RoutingSteps Error:", error);
                            });


                        // ==========================================
                        // GET MAKE FROM FROM SELECTED ROUTING
                        // ==========================================

                        api.getbulk("/WorkOrder/GetRoutingById?routingId=" + routeId)
                            .then((routing) => {

                                console.log("Selected Routing:", routing);

                                var mkPartId = routing.mkPartId;

                                console.log("Routing Make From PartId:", mkPartId);

                                if (mkPartId) {

                                    $('#ddlMakeFromPopup7')
                                        .val(mkPartId)
                                        .trigger('change');

                                }
                                else {

                                    $('#ddlMakeFromPopup7').val("");

                                }

                            })
                            .catch((error) => {

                                console.error("GetRoutingById Error:", error);

                            });

                    }
                    else {

                        // ==========================================
                        // MULTIPLE ROUTINGS
                        // ==========================================

                        selectElement.append(
                            `<option value="0">--Select--</option>`
                        );

                        $.each(data, (index, item) => {

                            selectElement.append(
                                `<option value="${item.routingId}">${item.routingName}</option>`
                            );

                        });

                        // Clear operations initially
                        $('#popup7StartingOpNo').html("");
                        $('#popup7EndingOpNo').html("");

                    }

                }).catch((error) => {

                    console.error("GetRoutings Error:", error);

                });
                $('#popup7EndingOpNo').prop("disabled", false);
                $('#popup7StartingOpNo').prop("disabled", false);
                $('#ManualEndOpNo').prop("disabled", false);
                $('#ddlMakeFromPopup7').empty();
                var altmanufpartid = partId;
                api.get("/masters/SortedMPMakeFromListeditwo?partId=" + altmanufpartid)
                    .then((data) => {
                        console.log(data);
                        var sortedMPF = data;

                        // REMOVE DUPLICATES
                        const uniqueMPF = [...new Set(sortedMPF.map(x => x.mpPartId))]
                            .map(mpPartId => {
                                return sortedMPF.find(x => x.mpPartId === mpPartId);
                            });

                        // DEFAULT OPTION
                        $("#ddlMakeFromPopup7").append(
                            "<option value=''>-- Select Make From --</option>"
                        );

                        // BIND DATA
                        uniqueMPF.forEach(function (mpm) {

                            $("#ddlMakeFromPopup7").append(
                                "<option value='" + mpm.mpPartId + "'>" +
                                mpm.inputPartNo + " / " + mpm.mfDescription +
                                "</option>"
                            );

                        });

                        // =========================================
                        // IF ONLY ONE VALUE
                        // AUTO SELECT + DISABLE
                        // =========================================

                        if (uniqueMPF.length === 1) {

                            $("#ddlMakeFromPopup7").val(uniqueMPF[0].mpPartId);

                            $("#ddlMakeFromPopup7").prop("disabled", true);

                        }
                        else {

                            $("#ddlMakeFromPopup7").prop("disabled", true);

                        }

                    })
                    .catch((error) => {

                        AppUtil.HandleError("", error);

                    });
            }
        }).catch((error) => {
        });
    }).catch((error) => {
        console.log(error);
    });

    document.getElementById("btn-close-ba-ExistingParts").click();


}
function SplitWO(element) {

    var relatedTarget = $(element);

    var workOrderId = relatedTarget.data("workorderid");
    var salesOrderId = relatedTarget.data("salesorderid");
    var woNumber = relatedTarget.data("wonumber");
    var partNo = relatedTarget.data("partno");
    var partDesc = relatedTarget.data("partdesc");
    var planCompletionDateStr = relatedTarget.data("plancompletiondatestr");
    var partId = relatedTarget.data("partid");
    var partType = relatedTarget.data("parttype");
    var calcWOQty = relatedTarget.data("calwoqty");
    var planWOQty = relatedTarget.data("planwoqty");
    var qtyonhand = relatedTarget.data("qtyonhand");
    var balsoqty = relatedTarget.data("balsoqty");
    var wostatus = relatedTarget.data("wostatus");
    var reloadOption = relatedTarget.data("reloadoption");

    // Open Split WO Popup
    $('#popup2').modal('show');

    // Bind Popup2 fields
    $('#p2WOid').val(workOrderId);
    $('#p2SalesOrderId').val(salesOrderId);
    $('#p2PartId').val(partId);
    $('#p2PartType').val(partType);
    $('#p2Status').val(wostatus);
    $('#p2ReloadOption').val(reloadOption);

    $('#p2WoNumber').text(woNumber);
    $('#p2PartNo').text(partNo);
    $('#P2partdesc').text(partDesc);
    $('#p2PlanWOQty').val(planWOQty);

    $('#p2totalSoQty').val(calcWOQty);
    $('#p2BalQty').val(balsoqty);
    $('#p2QtyOnHand').val(qtyonhand);
    $('#p2BaltoManuf').val(balsoqty-qtyonhand);


    $('#p2PlanComplDate').text(
        planCompletionDateStr.split("-").reverse().join("-")
    );

    $('#p2ParentWOId').val(workOrderId);

    // Reset recombine controls
    $("#recombineDiv").hide();
    $("#recombineWO").prop("checked", false);

    popup2show = true;
}
//function editwoold(element) {
//    //console.log("--Edit--");
//    var relatedTarget = $(element);
//    var workOrderId = relatedTarget.data("workorderid");
//    var salesOrderId = relatedTarget.data("salesorderid");
//    var woNumber = relatedTarget.data("wonumber");
//    var partNo = relatedTarget.data("partno");
//    var partDesc = relatedTarget.data("partdesc");
//    var planCompletionDateStr = relatedTarget.data("plancompletiondatestr");
//    var partId = relatedTarget.data("partid");
//    var partType = relatedTarget.data("parttype");
//    var planWOQty = relatedTarget.data("calwoqty");
//    var woNumber = relatedTarget.data("wonumber");
//    var wostatus = relatedTarget.data("wostatus");
//    var reloadOption = relatedTarget.data("reloadoption");
//    var daroutingid = relatedTarget.data("routingid");
//    var startopno = relatedTarget.data("startopno");
//    var endopno = relatedTarget.data("endopno");
//    document.getElementById('WoComplDate').value = planCompletionDateStr.split("-").reverse().join("-");
//    document.getElementById('p1planComplDate').value = planCompletionDateStr.split("-").reverse().join("-");
//    $('#PlanWoQty').val(0);
//    $('#SoQty').val(planWOQty);
//    $('#woNumber').text(woNumber);
//    $('#partNo').text(partNo);
//    $('#P1partdesc').text(partDesc);
//    $('#WOID').val(workOrderId);
//    $('#Popup20Woid').val(workOrderId);
//    $('#SalesOrderId').val(salesOrderId);
//    $('#PartId').val(partId);
//    $('#woStatus').val(wostatus);

//    var WOSoTable = [];
//    var temp = [];
//    if (workOrderId > 0) {
        
//        api.getbulk("/WorkOrder/GetSoWo?workOrderId=" + workOrderId).then((data) => {
//            //console.log(data);
//            $.each(data, (index, item) => {
//                var rowdata = {
//                    wosoId: parseInt(item.wosoId),
//                    workOrderId: parseInt(item.workOrderId),
//                    salesOrderId: parseInt(item.salesOrderId),
//                    active: parseInt(item.active)

//                };
//                temp.push(rowdata);
//            });
            

//            $.ajax({
//                type: "POST",
//                url: '/WorkOrder/GetOneSO',
//                contentType: "application/json; charset=utf-8",
//                headers: { 'Content-Type': 'application/json' },
//                data: JSON.stringify(temp),
//                dataType: "json",
//                success: function (result) {
//                    window.locationre = result.url;
//                    //console.log(result);
//                    $.each(result, (index, item) => {
//                        WOSoTable.push(item);
//                    });

//                    //CheckNumberOfSo(WOSoTable);     
//                    if (WOSoTable.length >= 2) {
//                        const salesOrderIdsToRemove = temp.filter((item) => item.active === 2).map((item) => item.salesOrderId);

//                        WOSoTable = WOSoTable.filter((item) => !salesOrderIdsToRemove.includes(item.salesOrderId));
//                        $('#woc-partno').modal('show');
//                        $('#popup2').modal('hide');
                                               
//                        var tablebody = $("#multipleSO tbody");
//                        $(tablebody).html("");//empty tbody
//                        if (WOSoTable.length === 0) {
//                            // 2. Insert the "No Records Found" row
//                            // We assume a standard table has a 6-column span (adjust 'colspan' as needed for your table)
//                            const noRecordsRow = `
//                <tr>
//                    <td colspan="20" style="text-align: center; color: #888;">
//                        <strong>No Records Found</strong>
//                    </td>
//                </tr>`;
//                            $(tablebody).append(noRecordsRow);
//                        }

//                        for (i = 0; i < WOSoTable.length; i++) {
//                            $(tablebody).append(AppUtil.ProcessTemplateData("MultipleSoRow", WOSoTable[i]));
//                        }


//                        if (partType === 1) {
                           
//                            $("#popup1DivRouting").show().addClass("row");
//                            $("#SubConGridDiv").show();
//                            api.getbulk("/WorkOrder/GetRoutings?manufPartId=" + parseInt(partId)).then((data) => {
//                                //console.log(data);
//                                const selectElement = $('#routing');
//                                selectElement.prop("disabled", false);
//                                selectElement.html("");
//                                if (data.length === 1) {
//                                    $('#routing').prop('readonly', true);
//                                    $('#routing').css('pointer-events', 'none');
//                                    $.each(data, (index, item) => {
//                                        selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);

//                                    });
//                                    var routeId = $('#routing').val();
//                                    $('#StartingOpNo').prop('readonly', true);
//                                    $('#StartingOpNo').css('pointer-events', 'none');
//                                    $('#EndingOpNo').prop('readonly', true);
//                                    $('#EndingOpNo').css('pointer-events', 'none');
//                                    api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
//                                        //console.log(data);
//                                        const selectstartElement = $('#StartingOpNo');
//                                        const selectEndOpNo = $('#EndingOpNo');
//                                        selectstartElement.html("");
//                                        $.each(data, (index, item) => {
//                                            selectstartElement.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
//                                        });
//                                        const reversedData = data.slice().reverse();
//                                        selectEndOpNo.html('');
//                                        $.each(reversedData, (index, item) => {
//                                            selectEndOpNo.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
//                                        });
//                                        loadWoSubCon();




//                                    }).catch((error) => {
//                                        console.error(error);
//                                    });


//                                } else {

//                                    selectElement.append(`<option value="0">--Select--</option>`);
//                                    $.each(data, (index, item) => {
//                                        selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);

//                                    });
//                                    $('#routing').val(daroutingid);
//                                    $('#StartingOpNo').val(startopno);
//                                    $('#EndingOpNo').val(endopno);
//                                }
                                
//                            }).catch((error) => {
//                            });
//                            $('#StartingOpNo').prop("disabled", false);
//                            $('#EndingOpNo').prop("disabled", false);
//                            $("#ddlmakefrompopup1").empty();
//                            var altmanufpartid = partId;
//                            api.get("/masters/SortedMPMakeFromListeditwo?partId=" + altmanufpartid)
//                                .then((data) => {
//                                    console.log(data);
//                                    var sortedMPF = data;

//                                    // REMOVE DUPLICATES
//                                    const uniqueMPF = [...new Set(sortedMPF.map(x => x.mpPartId))]
//                                        .map(mpPartId => {
//                                            return sortedMPF.find(x => x.mpPartId === mpPartId);
//                                        });

//                                    // DEFAULT OPTION
//                                    $("#ddlmakefrompopup1").append(
//                                        "<option value=''>-- Select Make From --</option>"
//                                    );

//                                    // BIND DATA
//                                    uniqueMPF.forEach(function (mpm) {

//                                        $("#ddlmakefrompopup1").append(
//                                            "<option value='" + mpm.mpPartId + "'>" +
//                                            mpm.inputPartNo + " / " + mpm.mfDescription +
//                                            "</option>"
//                                        );

//                                    });

//                                    // =========================================
//                                    // IF ONLY ONE VALUE
//                                    // AUTO SELECT + DISABLE
//                                    // =========================================

//                                    if (uniqueMPF.length === 1) {

//                                        $("#ddlmakefrompopup1").val(uniqueMPF[0].mpPartId);

//                                        $("#ddlmakefrompopup1").prop("disabled", true);

//                                    }
//                                    else {

//                                        $("#ddlmakefrompopup1").prop("disabled", false);

//                                    }

//                                })
//                                .catch((error) => {

//                                    AppUtil.HandleError("", error);

//                                });


//                        }
//                        else {
//                            $("#popup1DivRouting").hide();
//                            $("#SubConGridDiv").hide();
//                            const selectElement = $('#routing');
//                            selectElement.html("");
//                            selectElement.prop("disabled", true);
//                            $('#StartingOpNo').html("").prop("disabled", true);
//                            $('#EndingOpNo').html("").prop("disabled", true);
//                        }
//                    }
//                    else if (WOSoTable.length === 1) {
//                        if (reloadOption) {
//                            var sonumber = "";

//                            api.get("/WorkOrder/GetSoNumber?soid=" + parseInt(salesOrderId)).then((data) => {
//                                //console.log(data);
//                                sonumber = data.soNumber;
//                                $('#p3NsoNumber').text(sonumber);
//                            });
//                            $('#popup2').modal('hide');
//                            $('#popup3NewWo').modal('show');
//                            $("#NewpartNo").text(partNo);
//                            $("#P3Npartdesc").text(partDesc);
//                            $("#NewwoCompletedBy").text(planCompletionDateStr.split("-").reverse().join("-"));
//                            $("#NewTotalSoQty").val(planWOQty);
//                            $("#NewPlanWoQty").val(planWOQty);
//                            $("#Newwoid").val(workOrderId);
//                            $("#Newsoid").val(salesOrderId);
//                            $("#NewpartId").val(partId);
//                            $("#NewpartType").val(partType);
//                            $("#NewWoStatus").val(wostatus);
//                            $("#NewWoNumber").val(woNumber);
//                            $("#p3NReloadOption").val(reloadOption);
//                            $("#NewBalSoQty").val(0);
//                            $("#NewQtyOnHand").val(0); //reloadOption
//                            $("#NewWoComplDt").val(planCompletionDateStr.split("-").reverse().join("-"));
//                            document.getElementById("NewSaveWo").textContent = "Save WO";
//                        }
//                        else {
//                        $('#popup2').modal('show');
//                        $('#p2totalSoQty').val(planWOQty);
//                        $('#p2BalQty').val(0);
//                        $('#p2WoNumber').text(woNumber);
//                        $('#p2PartNo').text(partNo);
//                        $('#P2partdesc').text(partDesc);
//                         $('#p2WOid').val(workOrderId);

//                        $('#p2SalesOrderId').val(salesOrderId);
//                        $('#p2PartId').val(partId);
//                        $('#p2PartType').val(partType);
//                        $('#p2Status').val(wostatus);
//                        $('#p2ReloadOption').val(reloadOption);
//                            $('#p2PlanComplDate').text(planCompletionDateStr.split("-").reverse().join("-"));
//                            $("#recombineDiv").hide();
//                            $("#recombineWO").prop("checked", false);
//                            $('#p2ParentWOId').val(workOrderId);

//                        popup2show = true;
//                        }
//                    }
                    

//                }
//            });
          
            
//        }).catch((error) => {
//        });   
//    }
    
//}
function GetWOData(element) {

    var relatedTarget = $(element);

    return {
        workOrderId: relatedTarget.data("workorderid"),
        salesOrderId: relatedTarget.data("salesorderid"),
        woNumber: relatedTarget.data("wonumber"),
        partNo: relatedTarget.data("partno"),
        partDesc: relatedTarget.data("partdesc"),
        partId: relatedTarget.data("partid"),
        partType: relatedTarget.data("parttype"),
        planCompletionDateStr: relatedTarget.data("plancompletiondatestr"),
        requiredQuantity: relatedTarget.data("requiredquantity"),
        calcWOQty: relatedTarget.data("calwoqty"),
        routingId: relatedTarget.data("routingid"),
        startingOpNo: relatedTarget.data("startopno"),
        endingOpNo: relatedTarget.data("endopno"),
        reloadOption: relatedTarget.data("reloadoption"),
        woStatus: relatedTarget.data("wostatus"),
        planWOQnty: relatedTarget.data("planwoqty"),
        qtyOnHand: relatedTarget.data("qtyonhand"),
        balSoQnty: relatedTarget.data("balsoqty")
    };
}
function EditSoCombination(element) {
    var wo = GetWOData(element);

    LoadWOSOData(wo, "combination");

}

function EditWO(element) {
    var wo = GetWOData(element);
    LoadWOSOData(wo, "editwo");
}

//function SplitWO(element) {
//    var wo = GetWOData(element);
//    LoadWOSOData(wo, "splitwo");
//}
function LoadWOSOData(wo, mode) {

    var WOSoTable = [];
    var temp = [];

    if (wo.workOrderId <= 0)
        return;

    api.getbulk("/WorkOrder/GetSoWo?workOrderId=" + wo.workOrderId)
        .then((data) => {

            $.each(data, function (index, item) {

                temp.push({
                    wosoId: parseInt(item.wosoId),
                    workOrderId: parseInt(item.workOrderId),
                    salesOrderId: parseInt(item.salesOrderId),
                    active: parseInt(item.active)
                });

            });

            $.ajax({
                type: "POST",
                url: "/WorkOrder/GetOneSO",
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(temp),
                dataType: "json",

                success: function (result) {

                    WOSoTable = result;

                    if (mode === "combination") {

                        if (WOSoTable.length > 1) {

                            OpenSOCombinationPopup(
                                wo,
                                WOSoTable,
                                temp
                            );
                        }
                        else {

                            OpenEditWOPopup(
                                wo
                            );
                        }
                    }

                    else if (mode === "editwo") {

                        OpenEditWOPopup(
                            wo
                        );
                    }

                    else if (mode === "splitwo") {

                        OpenSplitWOPopup(
                            wo
                        );
                    }
                }
            });

        });
}
function OpenSOCombinationPopup(
    wo,
    WOSoTable,
    temp
) {
    $("#WOID").val(wo.workOrderId);
    $("#SalesOrderId").val(wo.salesOrderId);
    $("#PartId").val(wo.partId);

    $("#woNumber").text(wo.woNumber);
    $("#partNo").text(wo.partNo);
    $("#P1partdesc").text(wo.partDesc);
   // console.log("calcWOQty:", wo.calcWOQty);
   // console.log("planWOQnty:", wo.planWOQnty);
   // console.log("qtyOnHand:", wo.qtyOnHand);
    
    $("#SoQty").val(wo.calcWOQty);
    $("#PlanWoQty").val(wo.planWOQnty);
    $("#wocQtyOnHand").val(wo.qtyOnHand);
    $("#BalQty").val(wo.calcWOQty - wo.qtyOnHand);
  //  console.log("BalQty value:", $("#BalQty").val());

    $("#woStatus").val(wo.woStatus);

    document.getElementById("WoComplDate").value =
        wo.planCompletionDateStr.split("-").reverse().join("-");

    document.getElementById("p1planComplDate").value =
        wo.planCompletionDateStr.split("-").reverse().join("-");
    const salesOrderIdsToRemove =
        temp
            .filter(x => x.active === 2)
            .map(x => x.salesOrderId);

    WOSoTable =
        WOSoTable.filter(
            x => !salesOrderIdsToRemove.includes(x.salesOrderId)
        );

    $('#woc-partno').modal('show');

    var tablebody = $("#multipleSO tbody");

    tablebody.html("");

    if (WOSoTable.length === 0) {

        tablebody.append(`
            <tr>
                <td colspan="20" style="text-align:center;">
                    No Records Found
                </td>
            </tr>
        `);
    }

    $.each(WOSoTable, function (i, item) {

        tablebody.append(
            AppUtil.ProcessTemplateData(
                "MultipleSoRow",
                item
            )
        );

    });
    if (partType === 1) {

        $("#popup1DivRouting").show().addClass("row");
        $("#SubConGridDiv").show();
        api.getbulk("/WorkOrder/GetRoutings?manufPartId=" + parseInt(partId)).then((data) => {
            //console.log(data);
            const selectElement = $('#routing');
            selectElement.prop("disabled", false);
            selectElement.html("");
            if (data.length === 1) {
                $('#routing').prop('readonly', true);
                $('#routing').css('pointer-events', 'none');
                $.each(data, (index, item) => {
                    selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);

                });
                var routeId = $('#routing').val();
                $('#StartingOpNo').prop('readonly', true);
                $('#StartingOpNo').css('pointer-events', 'none');
                $('#EndingOpNo').prop('readonly', true);
                $('#EndingOpNo').css('pointer-events', 'none');
                api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
                    //console.log(data);
                    const selectstartElement = $('#StartingOpNo');
                    const selectEndOpNo = $('#EndingOpNo');
                    selectstartElement.html("");
                    $.each(data, (index, item) => {
                        selectstartElement.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
                    });
                    const reversedData = data.slice().reverse();
                    selectEndOpNo.html('');
                    $.each(reversedData, (index, item) => {
                        selectEndOpNo.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
                    });
                    loadWoSubCon();




                }).catch((error) => {
                    console.error(error);
                });


            } else {

                selectElement.append(`<option value="0">--Select--</option>`);
                $.each(data, (index, item) => {
                    selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);

                });
                $('#routing').val(daroutingid);
                $('#StartingOpNo').val(startopno);
                $('#EndingOpNo').val(endopno);
            }

        }).catch((error) => {
        });
        $('#StartingOpNo').prop("disabled", false);
        $('#EndingOpNo').prop("disabled", false);
        $("#ddlmakefrompopup1").empty();
        var altmanufpartid = partId;
        api.get("/masters/SortedMPMakeFromListeditwo?partId=" + altmanufpartid)
            .then((data) => {
                console.log(data);
                var sortedMPF = data;

                // REMOVE DUPLICATES
                const uniqueMPF = [...new Set(sortedMPF.map(x => x.mpPartId))]
                    .map(mpPartId => {
                        return sortedMPF.find(x => x.mpPartId === mpPartId);
                    });

                // DEFAULT OPTION
                $("#ddlmakefrompopup1").append(
                    "<option value=''>-- Select Make From --</option>"
                );

                // BIND DATA
                uniqueMPF.forEach(function (mpm) {

                    $("#ddlmakefrompopup1").append(
                        "<option value='" + mpm.mpPartId + "'>" +
                        mpm.inputPartNo + " / " + mpm.mfDescription +
                        "</option>"
                    );

                });

                // =========================================
                // IF ONLY ONE VALUE
                // AUTO SELECT + DISABLE
                // =========================================

                if (uniqueMPF.length === 1) {

                    $("#ddlmakefrompopup1").val(uniqueMPF[0].mpPartId);

                    $("#ddlmakefrompopup1").prop("disabled", true);

                }
                else {

                    $("#ddlmakefrompopup1").prop("disabled", false);

                }

            })
            .catch((error) => {

                AppUtil.HandleError("", error);

            });


    }
    else {
        $("#popup1DivRouting").hide();
        $("#SubConGridDiv").hide();
        const selectElement = $('#routing');
        selectElement.html("");
        selectElement.prop("disabled", true);
        $('#StartingOpNo').html("").prop("disabled", true);
        $('#EndingOpNo').html("").prop("disabled", true);
    }
    // Routing binding code can stay here
}
function OpenEditWOPopup(wo) {
    

    $('#popup3').modal('show');

    //====================================
    // Header
    //====================================
    api.get("/WorkOrder/GetSoNumber?soid=" + parseInt(wo.salesOrderId)).then((data) => {
        //console.log(data);
        sonumber = data.soNumber;
        $('#p3soNumber').text(sonumber);
    });
   // $("#p3soNumber").text(wo.soNumber || "");
    $("#p3partNo").text(wo.partNo || "");
    $("#P3partdesc").text(wo.partDesc || "");

    $("#woCompletedBy").text(
        wo.planCompletionDateStr
            ? wo.planCompletionDateStr.split("-").reverse().join("-")
            : ""
    );

    //====================================
    // Summary Section
    //====================================

    $("#singleTotalSoQty").val(wo.calcWOQty);
    $("#singlePlanWoQty").val(wo.planWOQnty);

    $("#singleBalSoQty").val(wo.balSoQnty);
    $("#singleQtyOnHand").val(wo.qtyOnHand);
    $("#singleNoofWoReleased").val(0);
    $("#singleSumWoQnty").val(0);
    $("#singleBalWoQty").val(0);

    var balmanufqnty = parseFloat(wo.calcWOQty || 0);

    $("#singleBalToManuf").val(wo.balSoQnty - wo.qtyOnHand);

    //====================================
    // Hidden Fields
    //====================================

    $("#woid").val(wo.workOrderId);
    $("#soid").val(wo.salesOrderId);
    $("#partId").val(wo.partId);
    $("#partType").val(wo.partType);

    $("#p3Status").val(wo.woStatus);
    $("#p3ReloadOption").val(wo.reloadOption);

    //====================================
    // WO Details
    //====================================

    $("#singleWoNumber").val(wo.woNumber);

    if (wo.planCompletionDateStr) {

        $("#singleWoComplDt").val(
            wo.planCompletionDateStr.split("-").reverse().join("-")
        );
    }

    //====================================
    // Routing Section
    //====================================

    if (parseInt(wo.partType) === 1) {

        $("#popup3divRouting").show().addClass("row");
        $("#SubConGridDivP3").hide();

        api.getbulk(
            "/WorkOrder/GetRoutings?manufPartId=" +
            parseInt(wo.partId)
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

                    loadWoP3SubConSIngle();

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
            wo.partId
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
                $('#singleRouting')
                    .val(wo.routingId)
                    .trigger('change');

                setTimeout(function () {

                    $('#singleStartOpNo').val(wo.startingOpNo);
                    $('#singleEndOpNo').val(wo.endingOpNo);

                }, 1500);
            });
        
    }
    else {

        $("#popup3divRouting").hide();

        $("#SubConGridDivP3").hide();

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
}
//function OpenSplitWOPopup(wo) {

//    $('#popup2').modal('show');

//    $('#p2WOid').val(
//        wo.workOrderId
//    );

//    $('#p2SalesOrderId').val(
//        wo.salesOrderId
//    );

//    $('#p2PartId').val(
//        wo.partId
//    );

//    $('#p2PartType').val(
//        wo.partType
//    );

//    $('#p2Status').val(
//        wo.woStatus
//    );

//    $('#p2WoNumber').text(
//        wo.woNumber
//    );

//    $('#p2PartNo').text(
//        wo.partNo
//    );

//    $('#p2totalSoQty').val(
//        wo.calcWOQty
//    );
//    $('#p2BalQty').val(
//        wo.calcWOQty
//    );
//    $('#p2QtyOnHand').val(0);
//    $('#p2PlanComplDate').text(
//        wo.planCompletionDateStr
//    );

//    $("#recombineDiv").hide();

//    $("#recombineWO").prop(
//        "checked",
//        false
//    );
//    $("#MultipleWo").prop('disabled', false);
//    var planwoqty = $('#p2totalSoQty').val();
//    var wonumber = $('#p2WoNumber').text();
//    var woid = $('#p2WOid').val();
//    var soid = $('#p2SalesOrderId').val();
//    var partid = $('#p2PartId').val();
//    var parttype = $('#p2PartType').val();
//    var wostatus = $('#p2Status').val();
//    var reloadOption = $('#p2ReloadOption').val();
//    var WoComplDate = new Date(Date.parse($('#p2PlanComplDate').text()));
//    var Compldt = $('#p2PlanComplDate').text();
//    var partNo = $('#p2PartNo').text();
//    var partDesc = $('#P2partdesc').text();
//    var formattedDate = WoComplDate.toISOString();
//    var requestInProgress = false;
//    let totalQuantity = 0;
//    var balsoqnty = $('#p2BalQty').val();
//    var qntyOnhand = $('#p2QtyOnHand').val();
//    var balmanuf = planwoqty - qntyOnhand;
//    $('#p2BaltoManuf').val(balmanuf);
//    //document.querySelectorAll('#MulitpleWOs tbody tr').forEach(row => {
//    //    const quantity = parseInt(row.cells[1].textContent);
//    //    if (!isNaN(quantity)) {
//    //        totalQuantity += quantity;
//    //    }
//    //});
//    $('#popup2Sum').val(0);
//    $('input[name="radioWO"]').prop('disabled', false);
//    $('input[name="equalwo"]').prop('disabled', false);
//    $("#MultipleWo").prop('disabled', false);
//    $("#NewWoPopupBtn").prop('disabled', false);

//    var sonumber = "";

//    var parentchildwo = [];

//    api.get("/WorkOrder/GetSoNumber?soid=" + soid).then(async (data) => {
//        //console.log(data);
//        sonumber = await data.soNumber;
//        $('#p2soNumber').text(sonumber);
//    });

//    api.getbulk("/WorkOrder/AllParentChildWos?parentWoId=" + woid).then(async (data) => {
//        //console.log(data);
//        var rop = "";
//        $.each(data, (index, item) => {
//            parentchildwo.push(item);
//            rop = item.reloadOption;
//        });
//        if (parentchildwo.length > 0) {
//            if (rop == "Manual") {
//                $('input[name="equalwo"]').prop('disabled', true);
//                $('input[name="radioWO"]').prop('disabled', true);
//                $('input[type=radio][name="radioWO"]').eq(2).prop('checked', true);
//                $('#equaldiv').hide();
//                $("#MultipleWo").prop('disabled', true);
//                $("#NewWoPopupBtn").prop('disabled', true);
//                $("#dispatchDate").prop('disabled', true);
//                $('#popup2Sum').val(planwoqty);
//            }
//            else {

//                $('input[name="equalwo"]').prop('disabled', true);
//                $('input[name="radioWO"]').prop('disabled', true);
//                $('input[type=radio][name="radioWO"]').eq(1).prop('checked', true);
//                $('#equaldiv').show();
//                $("#MultipleWo").prop('disabled', true);
//                $("#NewWoPopupBtn").prop('disabled', true);
//                $("#dispatchDate").prop('disabled', true);
//                $('#popup2Sum').val(planwoqty);
//                if (rop == "EQD_D") {
//                    $('input[type=radio][name="equalwo"]').eq(0).prop('checked', true);
//                } else if (rop == "EQD_W") {
//                    $('input[type=radio][name="equalwo"]').eq(1).prop('checked', true);
//                } else if (rop == "EQD_M") {
//                    $('input[type=radio][name="equalwo"]').eq(2).prop('checked', true);
//                }

//            }
//            let totalQuantity = parentchildwo.reduce((acc, current) => acc + current.calcWOQty, 0);
//            $('#popup2Sum').val(totalQuantity);
//            var tablebody = $("#MulitpleWOs tbody");
//            $(tablebody).html("");//empty tbody
//            if (parentchildwo.length === 0) {
//                // 2. Insert the "No Records Found" row
//                // We assume a standard table has a 6-column span (adjust 'colspan' as needed for your table)
//                const noRecordsRow = `
//                <tr>
//                    <td colspan="20" style="text-align: center; color: #888;">
//                        <strong>No Records Found</strong>
//                    </td>
//                </tr>`;
//                $(tablebody).append(noRecordsRow);
//            }

//            for (i = 0; i < parentchildwo.length; i++) {
//                $(tablebody).append(AppUtil.ProcessTemplateData("MultipleWoRow", parentchildwo[i]));
//            }
//            var actualRows = parentchildwo.length;

//            if (actualRows > 0) {

//                $("#recombineSection").show();

//            }
//            else {

//                $("#recombineSection").hide();

//            }
//        }
//    });



//    $('input[type=radio][name=radioWO]').change(function () {
//        if (this.value == "1") {
//            $('#equaldiv').hide();
//        } else if (this.value == "2") {
//            $('#equaldiv').show();
//        } else if (this.value == "3") {
//            $('#equaldiv').hide();
//            $('#popup3ManualMultiple').modal('show');
//            $('#p3MsoNumber').text(sonumber);
//            $("#ManualpartNo").text(partNo);
//            $("#P3Mpartdesc").text(partDesc);
//            $("#ManualwoCompletedBy").text(Compldt);
//            $("#ManualTotalSoQty").val(planwoqty);
//            $("#ManualPlanWoQty").val(planwoqty);
//            $("#ManualWoComplDt").val(Compldt.split("-").join("-"));
//            $("#Manualwoid").val(woid);
//            $("#Manualsoid").val(soid);
//            $("#ManualpartId").val(partid);
//            $("#ManualpartType").val(parttype);
//            $("#ManualWoNumber").val(wonumber);
//            $("#ManualStatus").val(wostatus);
//            $('#ManualBalSoQty').val(balsoqnty);
//            $('#ManualQtyOnHand').val(qntyOnhand);

//        } else {
//            $('#equaldiv').hide();
//        }
//    });

//    $('input[type=radio][name=equalwo]').change(function () {
//        //event.stopImmediatePropagation();
//        event.stopPropagation();
//        if (this.value == "1") {
//            var dispatchDateInput = $('#dispatchDate');
//            var dispatchDate = new Date(dispatchDateInput.val()); // assuming dispatchDate is an input field
//            var completedDateElement = $('#p2PlanComplDate').text();
//            var completedDate = new Date(completedDateElement.replace(/-/g, '/')); // assuming completedDate is an input field
//            var maxDate = new Date(completedDate); // Set the particular date here
//            var today = new Date();

//            if (dispatchDate > maxDate || dispatchDate < today) {
//                alert("Please select the Dispatch Date between Todays Date and Completed By Date");
//                return false;
//            }
//            var dateDiff = Math.abs(completedDate - dispatchDate); // calculate the absolute difference in milliseconds
//            var daysDiff = Math.ceil(dateDiff / (1000 * 3600 * 24)); // convert to days
//            if (isNaN(dispatchDate.getTime())) {
//                alert("Please Select Date.");
//                $(this).prop('checked', false);
//            }
//            if (daysDiff > 22) {
//                alert("The number of days between dispatch date and completed date must be lesser than 22 days.");
//                $(this).prop('checked', false); // uncheck the radio button
//            }
//            else {
//                var dispatchDateIso = dispatchDate.toISOString();
//                var completedDateIso = completedDate.toISOString();
//                var disoption = "Daily";
//                api.get("/WorkOrder/CalculateWOQuantity?dispatchStartDate=" + dispatchDateIso + "&soCompletionDate=" + completedDateIso + "&balanceToManufacture=" + planwoqty + "&dispatchOption=" + disoption).then((data) => {
//                    //console.log(data);
//                    noofWOCreation.push(...data);
//                });
//            }
//        } else if (this.value == "2") {
//            var dispatchDateInput = $('#dispatchDate');
//            var dispatchDate = new Date(dispatchDateInput.val()); // assuming dispatchDate is an input field
//            var completedDateElement = $('#p2PlanComplDate').text();
//            var completedDate = new Date(completedDateElement.replace(/-/g, '/')); // assuming completedDate is an input field
//            var maxDate = new Date(completedDate); // Set the particular date here
//            var today = new Date();

//            if (dispatchDate > maxDate || dispatchDate < today) {
//                alert("Please select the Dispatch Date between Todays Date and Completed By Date");
//                return false;
//            }
//            if (isNaN(dispatchDate.getTime())) {
//                alert("Please Select Date.");
//                $(this).prop('checked', false);
//            }
//            var dateDiff = Math.abs(completedDate - dispatchDate); // calculate the absolute difference in milliseconds
//            var daysDiff = Math.ceil(dateDiff / (1000 * 3600 * 24)); // convert to days
//            if (daysDiff <= 22) {
//                alert("The number of days between dispatch date and completed date must be greater than 22 days.");
//                $(this).prop('checked', false); // uncheck the radio button
//            }
//            else {
//                var dispatchDateIso = dispatchDate.toISOString();
//                var completedDateIso = completedDate.toISOString();
//                var disoption = "Weekly";
//                api.get("/WorkOrder/CalculateWOQuantity?dispatchStartDate=" + dispatchDateIso + "&soCompletionDate=" + completedDateIso + "&balanceToManufacture=" + planwoqty + "&dispatchOption=" + disoption).then((data) => {
//                    //console.log(data);
//                    noofWOCreation.push(...data);
//                    var tablebody = $("#MulitpleWOs tbody");
//                    $(tablebody).html("");//empty tbody
//                    if (noofWOCreation.length === 0) {
//                        // 2. Insert the "No Records Found" row
//                        // We assume a standard table has a 6-column span (adjust 'colspan' as needed for your table)
//                        const noRecordsRow = `
//                <tr>
//                    <td colspan="20" style="text-align: center; color: #888;">
//                        <strong>No Records Found</strong>
//                    </td>
//                </tr>`;
//                        $(tablebody).append(noRecordsRow);
//                    }

//                    for (i = 0; i < noofWOCreation.length; i++) {
//                        $(tablebody).append(AppUtil.ProcessTemplateData("MultipleWoRow", noofWOCreation[i]));
//                    }
//                });
//            }
//        } else if (this.value == "3") {
//            var dispatchDateInput = $('#dispatchDate');
//            var dispatchDate = new Date(dispatchDateInput.val()); // assuming dispatchDate is an input field
//            var completedDateElement = $('#p2PlanComplDate').text();
//            var completedDate = new Date(completedDateElement.replace(/-/g, '/')); // assuming completedDate is an input field
//            var maxDate = new Date(completedDate); // Set the particular date here
//            var today = new Date();

//            if (dispatchDate > maxDate || dispatchDate < today) {
//                alert("Please select the Dispatch Date between Todays Date and Completed By Date");
//                return false;
//            }
//            if (isNaN(dispatchDate.getTime())) {
//                alert("Please Select Date.");
//                $(this).prop('checked', false);
//            }
//            var dateDiff = Math.abs(completedDate - dispatchDate); // calculate the absolute difference in milliseconds
//            var daysDiff = Math.ceil(dateDiff / (1000 * 3600 * 24)); // convert to days
//            if (daysDiff <= 95) {
//                alert("The number of days between dispatch date and completed date must be greater than 95days.");
//                $(this).prop('checked', false); // uncheck the radio button
//            }
//            else {
//                var dispatchDateIso = dispatchDate.toISOString();
//                var completedDateIso = completedDate.toISOString();
//                var disoption = "Monthly";
//                api.get("/WorkOrder/CalculateWOQuantity?dispatchStartDate=" + dispatchDateIso + "&soCompletionDate=" + completedDateIso + "&balanceToManufacture=" + planwoqty + "&dispatchOption=" + disoption).then((data) => {
//                    //console.log(data);
//                    noofWOCreation.push(...data);
//                });
//            }

//        } else {

//        }
//    });

//    $("#MultipleWo").on("click", function () {
//        const selectedValue = $('input[name="equalwo"]:checked').val();
//        var eq = "";
//        if (selectedValue == "1") {
//            eq = "D";
//        }
//        else if (selectedValue == "2") {
//            eq = "W";
//        }
//        else {
//            eq = "M";
//        }
//        let result = confirm("Are You Sure You Want To Proceed?");
//        if (result) {

//        } else {
//            return false;
//        }
//        //if (requestInProgress) return;
//        //requestInProgress = true;
//        noofWOCreation.forEach((wo) => {
//            wo.partId = parseInt(partid);
//            wo.salesOrderId = parseInt(soid);
//            wo.parentWoId = parseInt(woid);
//            wo.reloadOption = "EQD_" + eq;
//        });
//        var tdata = [];
//        if (noofWOCreation.length > 1) {
//            $.ajax({
//                type: "POST",
//                url: '/BusinessAquisition/MultipleWOPostsplit',
//                contentType: "application/json; charset=utf-8",
//                headers: { 'Content-Type': 'application/json' },
//                data: JSON.stringify(noofWOCreation),
//                dataType: "json",
//                success: function (result) {
//                    //console.log(result);
//                    tdata.push(...result);
//                    var tablebody = $("#MulitpleWOs tbody");
//                    $(tablebody).html("");//empty tbody
//                    if (tdata.length === 0) {
//                        // 2. Insert the "No Records Found" row
//                        // We assume a standard table has a 6-column span (adjust 'colspan' as needed for your table)
//                        const noRecordsRow = `
//                <tr>
//                    <td colspan="20" style="text-align: center; color: #888;">
//                        <strong>No Records Found</strong>
//                    </td>
//                </tr>`;
//                        $(tablebody).append(noRecordsRow);
//                    }
//                    $("#p2ParentWOId").val(woid);

//                    $("#recombineDiv").show();

//                    $("#recombineWO").prop("checked", false);
//                    for (i = 0; i < tdata.length; i++) {
//                        $(tablebody).append(AppUtil.ProcessTemplateData("MultipleWoRow", tdata[i]));
//                    }
//                    var wosorel = [];
//                    var wosomethod = {};
//                    tdata.forEach(function (a, i) {
//                        wosorel.push({
//                            workOrderId: a.woid,
//                            salesOrderId: a.salesOrderId
//                        });
//                    });
//                    requestInProgress = false;
//                    wosomethod = Object.values(wosorel);
//                    //--
//                    $.ajax({
//                        type: "POST",
//                        url: '/BusinessAquisition/PostWoSoRel',
//                        contentType: "application/json; charset=utf-8",
//                        headers: { 'Content-Type': 'application/json' },
//                        data: JSON.stringify(wosomethod),
//                        dataType: "json",
//                        success: function (result) {
//                            window.locationre = result.url;
//                            noofWOCreation = [];
//                            $("#MultipleWo").prop('disabled', true);
//                            $('input[name="equalwo"]').prop('disabled', true);
//                            $('input[name="radioWO"]').prop('disabled', true);
//                            $('input[type=radio][name="radioWO"]').eq(1).prop('checked', true);
//                            $('#equaldiv').show();
//                            $("#MultipleWo").prop('disabled', true);
//                            $("#NewWoPopupBtn").prop('disabled', true);
//                            $("#dispatchDate").prop('disabled', true);
//                            requestInProgress = false;
//                            $('#popup2Sum').val(planwoqty);
//                        }
//                    });
//                    var completedDateElement = $('#p2PlanComplDate').text();
//                    var completedDate = new Date(completedDateElement.replace(/-/g, '/'));
//                    var woinactive = {
//                        woid: parseInt(woid),
//                        salesOrderId: parseInt(soid),
//                        wonumber: wonumber,
//                        partId: parseInt(partid),
//                        partType: parseInt(parttype),
//                        parentlevel: '',
//                        calcWOQty: parseInt(planwoqty),
//                        planCompletionDate: formattedDate,
//                        soComplDate: completedDate.toISOString(),
//                        routingId: parseInt(0),
//                        startingOpNo: parseInt(0),
//                        endingOpNo: parseInt(0),
//                        status: parseInt(1),
//                        active: 2
//                    };
//                    api.post("/businessaquisition/WOpostUpdate", woinactive).then((data) => {
//                        //console.log(data);
//                        //$('#popup3').modal('hide');
//                        //reloadWO(reloadOption, partid);
//                        loadWO();
//                    }).catch((error) => {
//                    });

//                }
//            });
//        }


//    });



//}
//function CheckNumberOfSo(WOSoTable) {
//    if (WOSoTable.length >= 2) {
//        $('#woc-partno').modal('show');
//        $('#popup2').modal('hide');
//        var tablebody = $("#multipleSO tbody");
//        $(tablebody).html("");//empty tbody

//        for (i = 0; i < WOSoTable.length; i++) {
//            $(tablebody).append(AppUtil.ProcessTemplateData("MultipleSoRow", WOSoTable[i]));
//        }


//        if (partType === 1) {
//            api.getbulk("/WorkOrder/GetRoutings?manufPartId=" + partId).then((data) => {
//                console.log(data);
//                const selectElement = $('#routing');
//                selectElement.prop("disabled", false);
//                $.each(data, (index, item) => {
//                    selectElement.html("");
//                    selectElement.append(`<option value="0">--Select--</option>`);
//                    selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);
//                });
//            }).catch((error) => {
//            });
//            $('#StartingOpNo').prop("disabled", false);
//            $('#EndingOpNo').prop("disabled", false);
//        }
//        else {
//            const selectElement = $('#routing');
//            selectElement.html("");
//            selectElement.prop("disabled", true);
//            $('#StartingOpNo').html("").prop("disabled", true);
//            $('#EndingOpNo').html("").prop("disabled", true);
//        }
//    }
//    else if (WOSoTable.length === 1) {
//        $('#popup2').modal('show');
//        $('#p2totalSoQty').val(planWOQty);
//        $('#p2BalQty').val(0);
//        //$('#woNumber').text(woNumber);
//        $('#p2PartNo').text(partNo);
//        $('#p2WOid').val(workOrderId);
//        $('#p2SalesOrderId').val(salesOrderId);
//        $('#p2PartId').val(partId);
//        $('#p2PartType').val(partType);
//        $('#p2PlanComplDate').text(planCompletionDateStr.split("-").reverse().join("-"));
//        //popup2show = true;
//    }
//}

function MulitpleSoTo1Wo(rowData) {
    $("#multiplesaleO").click();
    var tablebody = $("#multipleSO tbody");
    $(tablebody).html("");//empty tbody
    if (rowData.length === 0) {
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
    
    for (i = 0; i < rowData.length; i++) {
        $(tablebody).append(AppUtil.ProcessTemplateData("MultipleSoRow", rowData[i]));
    }
}
function loadWoSubCon() {
    var routingId = parseInt($("#routing").val());
    var planqnty = parseInt($("#SoQty").val());
    const StartingOpNo = $('#StartingOpNo option:selected').text();
    const EndingOpNo = $('#EndingOpNo option:selected').text();
    api.getbulk("/WorkOrder/Subcon?routingId="+routingId).then((data) => {
        var tablebody = $("#subConGridP1 tbody");
        $(tablebody).html("");//empty tbody
        //console.log(data);
        let groupedData = {};
        data.forEach((item) => {
            if (!groupedData[item.routingStepId]) {
                // Keep the first occurrence as-is
                groupedData[item.routingStepId] = { ...item };
            } else {
                // Update only the noOfOperations field, keeping other properties of the first row intact
                groupedData[item.routingStepId].noOfOperations += item.noOfOperations;
            }
        });

        // Convert grouped data back to an array
        data = Object.values(groupedData);
        for (let i = 0; i < data.length; i++) {
            let splitqnty = Math.round(planqnty / data.length);
            data[i].qnty = splitqnty;
            data[i].startingOpNo = StartingOpNo;
            data[i].endingOpNo = EndingOpNo;
            data[i].woid = "1";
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
                           data-workorderid="${data[i].woid}" data-salesorderid="${data[i].salesOrderId}" data-stepid="${data[i].routingStepId}"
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
function loadWoP3SubConSIngle() {
    var routingId = parseInt($("#singleRouting").val());
    var planqnty = parseInt($("#singlePlanWoQty").val());
    const StartingOpNo = $('#singleStartOpNo option:selected').text();
    const EndingOpNo = $('#singleEndOpNo option:selected').text();
    api.getbulk("/WorkOrder/Subcon?routingId=" + routingId).then((data) => {
        var tablebody = $("#subConGridP3 tbody");
        $(tablebody).html("");//empty tbody
        //console.log(data);
        let groupedData = {};
        data.forEach((item) => {
            if (!groupedData[item.routingStepId]) {
                groupedData[item.routingStepId] = { ...item };
            } else {
                // Update only the noOfOperations field, keeping other properties of the first row intact
                groupedData[item.routingStepId].noOfOperations += item.noOfOperations;
            }
        });
        data = Object.values(groupedData);
        for (let i = 0; i < data.length; i++) {
            let splitqnty = Math.round(planqnty / data.length);
            data[i].qnty = splitqnty;
            data[i].startingOpNo = StartingOpNo;
            data[i].endingOpNo = EndingOpNo;
            data[i].woid = "3S";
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
                           data-workorderid="${data[i].woid}" data-salesorderid="${data[i].salesOrderId}" data-stepid="${data[i].routingStepId}"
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

function loadWoP3SubConNew() {
    var routingId = parseInt($("#NewRouting").val());
    var planqnty = parseInt($("#NewPlanWoQty").val());
    const StartingOpNo = $('#NewStartOpNo option:selected').text();
    const EndingOpNo = $('#NewEndOpNo option:selected').text();
    api.getbulk("/WorkOrder/Subcon?routingId=" + routingId).then((data) => {
        var tablebody = $("#subConGridP3New tbody");
        $(tablebody).html("");//empty tbody
        //console.log(data);

        let groupedData = {};
        data.forEach((item) => {
            if (!groupedData[item.routingStepId]) {
                // Keep the first occurrence as-is
                groupedData[item.routingStepId] = { ...item };
            } else {
                // Update only the noOfOperations field, keeping other properties of the first row intact
                groupedData[item.routingStepId].noOfOperations += item.noOfOperations;
            }
        });
        data = Object.values(groupedData);
        for (let i = 0; i < data.length; i++) {
            let splitqnty = Math.round(planqnty / data.length);
            data[i].qnty = splitqnty;
            data[i].startingOpNo = StartingOpNo;
            data[i].endingOpNo = EndingOpNo;
            data[i].woid = "3N";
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

function loadWoP7SubCon() {
    var routingId = parseInt($("#popup7Routing").val());
    var planqnty = parseInt($("#popup7WoQnty").val());
    const StartingOpNo = $('#popup7StartingOpNo option:selected').text();
    const EndingOpNo = $('#popup7EndingOpNo option:selected').text();
    api.getbulk("/WorkOrder/Subcon?routingId=" + routingId).then((data) => {
        var tablebody = $("#subConGridP7 tbody");
        $(tablebody).html("");
        let groupedData = {};
        data.forEach((item) => {
            if (!groupedData[item.routingStepId]) {
                // Keep the first occurrence as-is
                groupedData[item.routingStepId] = { ...item };
            } else {
                // Update only the noOfOperations field, keeping other properties of the first row intact
                groupedData[item.routingStepId].noOfOperations += item.noOfOperations;
            }
        });

        // Convert grouped data back to an array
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


function GetAllSubCons(woid) {
    api.getbulk("/WorkOrder/GetAllSubCons?woid=" + woid).then((data) => {
        //data = data.filter(item => item.woId === woid);
        var tablebody = $("#P20SupplierGrid tbody");
        $(tablebody).html("");//empty tbody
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
        //console.log(data);
        let totalQuantity = 0;
        let totalprice = 0;
        subcontotal = 0;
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
            totalQuantity += Number(data[i].qnty);
            totalprice += Number(data[i].procPrice);
            $(tablebody).append(AppUtil.ProcessTemplateData("P10SupplierGridRow", data[i]));
            subcontotal = totalQuantity;
        }
        const totalRow = `
            <tr>
                <td> </td>
                <td style="text-align: center; font-weight: bold;">Total Quantity : ${totalQuantity}</td>
                <td style="text-align: center; font-weight: bold;">Total Price : ${totalprice}</td>
                <td> </td>
            </tr>
        `;

        $(tablebody).append(totalRow);
    }).catch((error) => {
    });
}
function EditSubSupplier(element) {
    var relatedTarget = $(element);
    var calcdate = relatedTarget.data("calcdate");
    var price = relatedTarget.data("price");
    var qnty = relatedTarget.data("qnty");
    var subconid = relatedTarget.data("subconid");
    var workOrderId = relatedTarget.data("woid");
    var suppid = relatedTarget.data("suppid");
    var addninfo = relatedTarget.data("addninfo");
    var delv = relatedTarget.data("delv");
    let datePart = calcdate.split("T")[0];
    $("#P20Supplier").val(suppid);
    $("#Popup20Woid").val(workOrderId);
    $("#Popup20WoSubConId").val(subconid);
    $("#P20AgrDate").val(datePart);
    $("#P20DelQnty").val(qnty);
    $("#P20AddnInfo").val(addninfo);
    $("#P20Convprice").val(price);
    if (delv === "MD") {
        $("#flexSwitchCheckDefault").prop("checked", true);
    } else {
        $("#flexSwitchCheckDefault").prop("checked", false);
    }
    api.getbulk("/WorkOrder/GetAllSubCons?woid=" + workOrderId).then((data) => {
        data = data.filter(item => item.supplierId === suppid);
        if (data.length > 1) {
            $("#flexSwitchCheckDefault").prop("disabled", true);
            $("#flexSwitchCheckDefault").prop("checked", true);
        } else {
            $("#flexSwitchCheckDefault").prop("disabled", false);
        }
    }).catch((error) => {
    });
}
function DeleteSubSupplier(element) {
    var relatedTarget = $(element);
    var workOrderId = relatedTarget.data("woid");
    var subconid = relatedTarget.data("subconid");
    let result = confirm("Are You Sure You Want To Delete This?");
    if (result) {
        api.getbulk("/WorkOrder/DeleteSubCon?id=" + subconid).then((data) => {
            GetAllSubCons(workOrderId);
        });
    } else {
        return false;
    }
}
//$("#btnRecombineWO").on("click", function () {

//    let result = confirm("Are you sure you want to recombine to single WO?");

//    if (!result) {
//        return false;
//    }

//    var parentWoId = parseInt($("#p2ParentWOId").val());

//    api.post("/BusinessAquisition/RecombineWO?parentWoId=" + parentWoId)
//        .then((data) => {

//            alert("WO Recombined Successfully");

//            $("#popup2").modal("hide");

//            loadWO();

//        })
//        .catch((error) => {

//            AppUtil.HandleError("", error);

//        });

//});
$("#recombineWO").on("change", function () {

    if (!this.checked) {
        return;
    }

    let result = confirm("Are you sure you want to recombine to single WO?");

    if (!result) {

        $(this).prop("checked", false);

        return false;
    }

    var parentWoId = parseInt($("#p2ParentWOId").val());

    api.post("/BusinessAquisition/RecombineWO?parentWoId=" + parentWoId)
        .then((data) => {

            alert("WO Recombined Successfully");

            $("#popup2").modal("hide");

            loadWO();

        })
        .catch((error) => {

            AppUtil.HandleError("", error);

            $(this).prop("checked", false);

        });

});





function DeleteWo(element) {
    var relatedTarget = $(element);
    var workOrderId = relatedTarget.data("workorderid");
    //var subconid = relatedTarget.data("subconid");
    let result = confirm("Are You Sure You Want To Delete This WO?");
    if (result) {
        api.getbulk("/WorkOrder/AllProductionWo").then((data) => {
            data = data.filter(item => item.status === 1 && item.woId === workOrderId);
            if (data.length === 0) {

                api.getbulk("/WorkOrder/DeleteWo?id=" + workOrderId + "&productionPlanId=" + 0).then((data) => {

                    if (data == false || data == true) {

                    } else {
                        alert(data);
                    }
                    loadWO();
                    loadSO();
                });
            }
           else if (data.length > 0) {
                api.getbulk("/WorkOrder/DeleteWo?id=" + workOrderId + "&productionPlanId=" + data[0].productionPlanId).then((data) => {

                    if (data == false || data == true) {

                    } else {
                        alert(data);
                    }
                    loadWO();
                    loadSO();
                });
            }
        });
    } else {
        return false;
    }
}

$('#popup7Routing').on('change', (e) => {

    const routeId = $(e.target).val();

    if (!routeId || routeId == "0") {

        $('#popup7StartingOpNo').html("");
        $('#popup7EndingOpNo').html("");
        $('#ddlMakeFromPopup7').val("");

        return;
    }

    //====================================
    // Routing Steps
    //====================================

    api.getbulk(
        "/WorkOrder/RoutingSteps?routingId=" + routeId
    )
        .then((data) => {

            const selectstartElement = $('#popup7StartingOpNo');
            const selectEndOpNo = $('#popup7EndingOpNo');

            selectstartElement.html("");

            $.each(data, (index, item) => {

                selectstartElement.append(
                    `<option value="${item.stepId}">
                    ${item.stepNumber}
                </option>`
                );

            });

            const reversedData = data.slice().reverse();

            selectEndOpNo.html("");

            $.each(reversedData, (index, item) => {

                selectEndOpNo.append(
                    `<option value="${item.stepId}">
                    ${item.stepNumber}
                </option>`
                );

            });

        })
        .catch((error) => {

            console.error(error);

        });


    //====================================
    // Get Make From PartId from Routing
    //====================================

    api.getbulk(
        "/WorkOrder/GetRoutingById?routingId=" + routeId
    )
        .then((routing) => {

            console.log("Routing:", routing);

            const mkPartId = routing.mkPartId;

            console.log("MkPartId:", mkPartId);

            if (mkPartId) {

                $('#ddlMakeFromPopup7')
                    .val(mkPartId)
                    .trigger('change');

            }
            else {

                $('#ddlMakeFromPopup7').val("");

            }

        })
        .catch((error) => {

            console.error("GetRoutingById Error:", error);

            $('#ddlMakeFromPopup7').val("");

        });

});



function loadSOCombinationTable() {

    var tbody = $("#tblSOCombinationBody");

    $(tbody).html("");

    soCombinationGroups.forEach(function (group) {

        var salesOrders = group.salesOrders;

        salesOrders.forEach(function (item) {

            var rowData = {
                partId: item.partId,
                salesOrderId: item.salesOrderId,
                woNumber: item.woNumber || "",
                saleOrderNo: item.saleOrderNo || "",
                customerName: item.customerName || "-",
                partNo: item.partNo || "",
                soQty: item.soQty,
                planCompletionDate: formatSOPlanDate(item.planCompletionDate) || "",
                woPlanDate: item.woPlanDate || "",
                qtyOnHand: parseInt(item.qtyOnHand) ,
                calcWOQty: item.calcWOQty 
            };

            $(tbody).append(
                AppUtil.ProcessTemplateData("SOCombinationRow", rowData)
            );

        });

    });
   // updateSOCombinationButtons();

}
function formatSOPlanDate(dateValue) {

    if (!dateValue) {
        return "";
    }

    var date = parseSOPlanDate(dateValue);

    if (isNaN(date.getTime())) {
        return dateValue;
    }

    var day = String(date.getDate()).padStart(2, '0');
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var year = date.getFullYear();

    return day + "-" + month + "-" + year;
}
function parseSOPlanDate(dateValue) {

    if (!dateValue) {
        return new Date(8640000000000000);
    }

    // Supports dd-MM-yyyy
    var parts = dateValue.split("-");

    if (parts.length === 3 && parts[0].length <= 2) {
        return new Date(
            parseInt(parts[2]),
            parseInt(parts[1]) - 1,
            parseInt(parts[0])
        );
    }

    // Supports yyyy-MM-dd and other JavaScript-recognized formats
    return new Date(dateValue);
}
function updateSOGenerationState(isGenerated) {

    $("#btnGenerateSeparateWO").prop("disabled", isGenerated);
    $("#btnGenerateCombinedWO").prop("disabled", isGenerated);

    $("#btnUndoSOChanges").prop("disabled", !isGenerated);
}
//function updateSOCombinationButtons() {

//    var checkedCount = $("#tblSOCombinationBody .so-combine-checkbox:checked").length;

//    $("#btnGenerateSeparateWO").prop("disabled", checkedCount > 0);

//}
//$(document).on("change", ".so-combine-checkbox", function () {

//    updateSOCombinationButtons();

//});
$("#btnGenerateSeparateWO").secureClick(  function () {

    var selectedRowsData = [];
    var WoSoRel = [];

    tempSelectedSOData.forEach(function (item) {
        selectedRowsData.push({
            salesOrderId: item.salesOrderId,
            wonumber: "",
            partId: item.partId,
            saleOrderNo: item.saleOrderNo,
            partNo: item.partNo,
            partType: item.partType,
            partlevel: item.partlevel,
            calcWOQty: item.calcWOQty,
            planCompletionDate: item.planCompletionDate,
            soComplDate: item.soComplDate
        });
    });

    if (selectedRowsData.length === 0) return;

    $("#preloaderblurred").show();

    $.ajax({
        type: "POST",
        url: '/BusinessAquisition/MultipleWOPost',
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(selectedRowsData),
        dataType: "json",
        success: function (result) {

            loadmissingdetails(result.missing);

            // Assumes result.created is returned in the same order
            // as selectedRowsData, with one created WO per input.
            result.created.forEach(function (a, index) {
                WoSoRel.push({
                    workOrderId: a.woid,
                    salesOrderId: selectedRowsData[index].salesOrderId
                });
            });

            $.ajax({
                type: "POST",
                url: '/BusinessAquisition/PostWoSoRel',
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(WoSoRel),
                dataType: "json",
                success: function (relResult) {
                    window.locationre = relResult.url || result.url;
                    loadWO();
                    loadSO();
                    refreshSOCombinationWOData();
                },
                complete: function () {
                    $("#preloaderblurred").hide();
                }
            });
        },
        error: function () {
            $("#preloaderblurred").hide();
        }
    });
});

$("#btnGenerateCombinedWO").secureClick(  function () {

    var partIdMap = {};
    var selectedRowsData = [];
    var WoSoRel = [];

    tempSelectedSOData.forEach(function (item) {

        if (partIdMap[item.partId]) {

            partIdMap[item.partId].calcWOQty += item.calcWOQty;

            partIdMap[item.partId].salesOrderIds.push(item.salesOrderId);

            var currentDate = parseSOPlanDate(item.planCompletionDate);
            var storedDate = parseSOPlanDate(partIdMap[item.partId].planCompletionDate);

            if (currentDate < storedDate) {
                partIdMap[item.partId].planCompletionDate = item.planCompletionDate;
                partIdMap[item.partId].salesOrderId = item.salesOrderId;
            }

        } else {

            var rowData = {
                salesOrderId: item.salesOrderId,
                salesOrderIds: [item.salesOrderId],
                wonumber: "",
                partId: item.partId,
                saleOrderNo: item.saleOrderNo,
                partNo: item.partNo,
                partType: item.partType,
                partlevel: item.partlevel,
                calcWOQty: item.calcWOQty,
                planCompletionDate: item.planCompletionDate,
                soComplDate: item.soComplDate
            };

            partIdMap[item.partId] = rowData;
        }
    });

    selectedRowsData = Object.values(partIdMap);

    if (selectedRowsData.length === 0) return;

    $("#preloaderblurred").show();

    $.ajax({
        type: "POST",
        url: '/BusinessAquisition/MultipleWOPost',
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(selectedRowsData),
        dataType: "json",
        success: function (result) {

            loadmissingdetails(result.missing);

            result.created.forEach(function (a) {

                var group = partIdMap[a.partId];

                if (group) {
                    group.salesOrderIds.forEach(function (salesOrderId) {
                        WoSoRel.push({
                            workOrderId: a.woid,
                            salesOrderId: salesOrderId
                        });
                    });
                }
            });

            $.ajax({
                type: "POST",
                url: '/BusinessAquisition/PostWoSoRel',
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify(WoSoRel),
                dataType: "json",
                success: function (relResult) {
                    window.locationre = relResult.url || result.url;
                    refreshSOCombinationWOData();
                    loadWO();
                    loadSO();
                },
                complete: function () {
                    $("#preloaderblurred").hide();
                }
            });
        },
        error: function () {
            $("#preloaderblurred").hide();
        }
    });
});


function refreshSOCombinationWOData() {

    var salesOrderIds = tempSelectedSOData.map(function (item) {
        return item.salesOrderId;
    });

    $.ajax({
        type: "POST",
        url: '/BusinessAquisition/GetSOWorkOrderDetails',
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(salesOrderIds),
        dataType: "json",
        success: function (result) {

            // Update WO details for each Sales Order
            tempSelectedSOData.forEach(function (item) {

                var woDetails = result.filter(function (wo) {
                    return wo.salesOrderId === item.salesOrderId;
                });

                if (woDetails.length > 0) {

                    // If one SO has multiple WOs, display the first one for now.
                    var wo = woDetails[0];

                    item.woId = wo.woId;
                    item.woNumber = wo.woNumber;
                    item.woPlanDate = wo.woPlanDate;
                    item.calcWOQty = wo.woQty;
                }
                else {
                    item.woId = "";
                    item.woNumber = "";
                    item.woPlanDate = "";
                }
            });

            // Rebuild groups using updated temporary data
            var partIdMapForPopup = {};

            tempSelectedSOData.forEach(function (item) {

                if (!partIdMapForPopup[item.partId]) {
                    partIdMapForPopup[item.partId] = [];
                }

                partIdMapForPopup[item.partId].push(item);
            });

            soCombinationGroups = Object.keys(partIdMapForPopup)
                .map(function (partId) {
                    return {
                        partId: parseInt(partId),
                        salesOrders: partIdMapForPopup[partId]
                    };
                });

            // Sort SOs within each Part No by plan date
            soCombinationGroups.forEach(function (group) {

                group.salesOrders.sort(function (a, b) {
                    return parseSOPlanDate(a.planCompletionDate) -
                        parseSOPlanDate(b.planCompletionDate);
                });

            });

            loadSOCombinationTable();
            updateSOGenerationState(true);
        },
        error: function (xhr) {
            console.log("Unable to refresh WO details:", xhr.responseText);
        }
    });
}


$("#btnUndoSOChanges").on("click", function () {

    if (!confirm("Are you sure you want to undo all changes ?")) {
        return;
    }

    // Get distinct generated WO numbers
    var woNumbers = tempSelectedSOData
        .map(function (item) {
            return item.woNumber;
        })
        .filter(function (woNumber) {
            return woNumber && woNumber.trim() !== "";
        });

    woNumbers = [...new Set(woNumbers)];

    if (woNumbers.length === 0) {
        alert("No generated Work Orders found.");
        return;
    }

    $("#preloaderblurred").show();

    $.ajax({
        type: "POST",
        url: '/WorkOrder/UndoGeneratedWOs',
        contentType: "application/json; charset=utf-8",
        data: JSON.stringify(woNumbers),
        dataType: "json",
        success: function (result) {

            if (result.success) {

                // Restore original selected SO data
                tempSelectedSOData = JSON.parse(
                    JSON.stringify(originalSelectedSOData)
                );

                // Rebuild original Part No groups
                var partIdMapForPopup = {};

                tempSelectedSOData.forEach(function (item) {

                    if (!partIdMapForPopup[item.partId]) {
                        partIdMapForPopup[item.partId] = [];
                    }

                    partIdMapForPopup[item.partId].push(item);
                });

                soCombinationGroups = Object.keys(partIdMapForPopup)
                    .map(function (partId) {
                        return {
                            partId: parseInt(partId),
                            salesOrders: partIdMapForPopup[partId]
                        };
                    });

                soCombinationGroups.forEach(function (group) {
                    group.salesOrders.sort(function (a, b) {
                        return parseSOPlanDate(a.planCompletionDate) -
                            parseSOPlanDate(b.planCompletionDate);
                    });
                });

                // Reload the original popup table
                loadSOCombinationTable();

                // Enable generation buttons and disable Undo
                updateSOGenerationState(false);
                
                loadWO();
                loadSO();

                alert("Generated Work Orders have been reverted successfully.");
            }
        },
        error: function (xhr) {
            alert("Unable to undo the generated Work Orders.");
            console.log(xhr.responseText);
        },
        complete: function () {
            $("#preloaderblurred").hide();
        }
    });
});

function loadmanualSplitWOs(parentWoId) {
    $("#preloaderblurred").show();

    api.get("/BusinessAquisition/GetManualSplitWOs?parentWoId=" + parentWoId).then((data) => {

        var tablebody = $("#MulitpleWOs tbody");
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
            $("#recombineDiv").hide();

        }
        else {
            $("#recombineDiv").show();
        }
        let totalQuantity = 0;
       
        
        for (i = 0; i < data.length; i++) {
            totalQuantity += data[i].calcWOQty;
            $(tablebody).append(AppUtil.ProcessTemplateData("MultipleWoRow", data[i]));
        }
        $('#popup2Sum').val(totalQuantity);
        $("#preloaderblurred").hide();

    }).catch((error) => {
        $("#preloaderblurred").hide();
    });
}
$('#popupEditSplitWo').on('shown.bs.modal', function (event) {

    var totalsoqty = $('#p2totalSoQty').val();
    var sonumber = $('#p2soNumber').text();
    var partid = $('#p2PartId').val();
    var parttype = $('#p2PartType').val();
    var partNo = $('#p2PartNo').text();
    var partDesc = $('#P2partdesc').text();
    var balsoqnty = $('#p2BalQty').val();
    var qntyOnhand = $('#p2QtyOnHand').val();
    var baltomanuf = balsoqnty - qntyOnhand;

    $("#EditSplitWoPartNo").text(partNo);
    $("#EditSplitWoPartDesc").text(partDesc);
    $("#EditSplitWoSoNumber").text(sonumber);
    $("#EditSplitWoTotalSoQty").val(totalsoqty);
    $("#EditSplitWoBalSoQty").val(balsoqnty);
    $("#EditSplitWoQtyOnHand").val(qntyOnhand);
    $("#EditSplitWoBalToManuf").val(baltomanuf);

    $("#EditSplitWoNoofWoReleased").val(0);
    $("#EditSplitWoSumWoQnty").val(0);
    $("#EditSplitWoBalWoQty").val(0);






    var button = $(event.relatedTarget);
    var plancompletiondatestr = button.data('plancompletiondatestr');
    var WoComplDate = new Date(Date.parse(plancompletiondatestr));
    var Compldt = plancompletiondatestr;
    var planwoqty = button.data('planwoqty');
    var wonumber = button.data('wonumber');
    var routingid = button.data('routid');
    var startoprno = button.data('startopno');
    var endoprno = button.data('endopno');
    var woid = button.data('workorderid');
    var parentwoid = button.data('parent');




    $('#EditSplitWoCompletedBy').text(
        plancompletiondatestr.split("-").reverse().join("-")
    );
    $("#EditSplitWoWoid").val(woid);
    $("#EditSplitparentwoid").val(parentwoid);


    $("#EditSplitWoPlanWoQty").val(planwoqty);
    $("#EditSplitWoNumber").val(wonumber);
    
    $("#EditSplitWoComplDt").val(
        plancompletiondatestr.split("-").reverse().join("-")
    );





    if (parttype =="1") {

        $("#EditSplitWoDivRouting").show();
      //  $("#SubConGridDiv").show();
        api.getbulk("/WorkOrder/GetRoutings?manufPartId=" + parseInt(partid)).then((data) => {
            //console.log(data);
            const selectElement = $('#EditSplitWoRouting');
            selectElement.prop("disabled", false);
            selectElement.html("");
            if (data.length === 1) {
                $('#EditSplitWoRouting').prop('readonly', true);
                $('#EditSplitWoRouting').css('pointer-events', 'none');
                $.each(data, (index, item) => {
                    selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);

                });
                var routeId = $('#EditSplitWoRouting').val();
                $('#EditSplitWoStartOpNo').prop('readonly', true);
                $('#EditSplitWoStartOpNo').css('pointer-events', 'none');
                $('#EditSplitWoEndOpNo').prop('readonly', true);
                $('#EditSplitWoEndOpNo').css('pointer-events', 'none');
                api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
                    //console.log(data);
                    const selectstartElement = $('#EditSplitWoStartOpNo');
                    const selectEndOpNo = $('#EditSplitWoEndOpNo');
                    selectstartElement.html("");
                    $.each(data, (index, item) => {
                        selectstartElement.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
                    });
                    const reversedData = data.slice().reverse();
                    selectEndOpNo.html('');
                    $.each(reversedData, (index, item) => {
                        selectEndOpNo.append(`<option value="${item.stepOperation}">${item.stepOperation}</option>`);
                    });
                    //loadWoSubCon();




                }).catch((error) => {
                    console.error(error);
                });


            } else {

                selectElement.append(`<option value="0">--Select--</option>`);
                $.each(data, (index, item) => {
                    selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);

                });
                $('#EditSplitWoRouting').val(routingid);
                $('#EditSplitWoStartOpNo').val(startoprno);
                $('#EditSplitWoEndOpNo').val(endoprno);
            }

        }).catch((error) => {
        });
        $('#EditSplitWoStartOpNo').prop("disabled", false);
        $('#EditSplitWoEndOpNo').prop("disabled", false);
        $("#EditSplitWoMakefrom").empty();
        var altmanufpartid = partid;
        api.get("/masters/SortedMPMakeFromListeditwo?partId=" + altmanufpartid)
            .then((data) => {
                console.log(data);
                var sortedMPF = data;

                // REMOVE DUPLICATES
                const uniqueMPF = [...new Set(sortedMPF.map(x => x.mpPartId))]
                    .map(mpPartId => {
                        return sortedMPF.find(x => x.mpPartId === mpPartId);
                    });

                // DEFAULT OPTION
                $("#EditSplitWoMakefrom").append(
                    "<option value=''>-- Select Make From --</option>"
                );

                // BIND DATA
                uniqueMPF.forEach(function (mpm) {

                    $("#EditSplitWoMakefrom").append(
                        "<option value='" + mpm.mpPartId + "'>" +
                        mpm.inputPartNo + " / " + mpm.mfDescription +
                        "</option>"
                    );

                });

                // =========================================
                // IF ONLY ONE VALUE
                // AUTO SELECT + DISABLE
                // =========================================

                if (uniqueMPF.length === 1) {

                    $("#EditSplitWoMakefrom").val(uniqueMPF[0].mpPartId);

                    $("#EditSplitWoMakefrom").prop("disabled", true);

                }
                else {

                    $("#EditSplitWoMakefrom").prop("disabled", false);

                }

            })
            .catch((error) => {

                AppUtil.HandleError("", error);

            });


    }
    else {
        $("#EditSplitWoDivRouting").hide();
        //$("#SubConGridDiv").hide();
        const selectElement = $('#EditSplitWoRouting');
        selectElement.html("");
        selectElement.prop("disabled", true);
        $('#EditSplitWoStartOpNo').html("").prop("disabled", true);
        $('#EditSplitWoEndOpNo').html("").prop("disabled", true);
    }



});


$('#EditSplitWoRouting').on('change', (e) => {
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
        const selectElement = $('#EditSplitWoStartOpNo');
        const selectEndOpNo = $('#EditSplitWoEndOpNo');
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



                $('#EditSplitWoMakefrom')
                    .val(mkPartId)
                    .trigger('change');

            }
            else {

                console.log("MkPartId is empty");

                $('#EditSplitWoMakefrom').val("");

            }

        })
        .catch((error) => {

            console.error("GetRoutingById Error:", error);

            $('#EditSplitWoMakefrom').val("");

        });
});
$("#EditSplitWoSaveWo").on("click", function () {
    var woid = parseInt($("#EditSplitWoWoid").val());
    var parentwoid = parseInt($("#EditSplitparentwoid").val());
     
    var planWoQty = parseInt($("#EditSplitWoPlanWoQty").val());
    var wonumber = $("#EditSplitWoNumber").val();
    var WoComplDate = new Date(Date.parse($('#EditSplitWoComplDt').val()));
    var formattedDate = WoComplDate.toISOString();
    var routingid = $("#EditSplitWoRouting").val();
    var startingOpNo = $("#EditSplitWoStartOpNo").val();
    var endingOpNo = $("#EditSplitWoEndOpNo").val();
   
    var makeFromId = $("#EditSplitWoMakefrom").val();
    const woCompletedByText = $('#EditSplitWoCompletedBy').text().trim();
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

        $('#EditSplitWoComplDt').val(woCompletedByText);
        return false;
    }
    else {
        formattedDate = WoComplDate.toISOString();
    }




    

    var rowData = {
        woid: parseInt(woid),
        calcWOQty: parseInt(planWoQty),
        planWOQnty: parseInt(planWoQty),
        planCompletionDate: formattedDate,
        routingId: parseInt(routingid),
        startingOpNo: parseInt(startingOpNo),
        endingOpNo: parseInt(endingOpNo),
        input_Part_No: parseInt(makeFromId)
    };

    api.post("/businessaquisition/WOsplitUpdate", rowData).then((data) => {
        loadmanualSplitWOs(parentwoid);
        $('#popupEditSplitWo').modal('hide');

    }).catch((error) => {
    });

});
function DeleteSplitWo(element) {
    var relatedTarget = $(element);
    var workOrderId = relatedTarget.data("workorderid");
    var parentworkorderid = relatedTarget.data("parent");
    let result = confirm("Are You Sure You Want To Delete This Split WO?");

    if (result) {
        

        api.getbulk("/WorkOrder/Deletesplitwo?id=" + workOrderId).then((data) => {

                    if (data !== true) {
                        alert(data);
                    }

                loadWO();
                loadmanualSplitWOs(parentworkorderid);
                });
        
    }
    else {
        return false;
    }
}



