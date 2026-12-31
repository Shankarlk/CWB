let isP81Modified = false;
let isP14Modified = false;
let isP11Modified = false;
let originalRoutingId = 0;
let currentRoutingId = 0;
let mcAdd = 0;
let mcNotAdd = 0;
let Popup10Open = 0;
let closeP26 = 0;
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
$(document).ready(function () {
    $("#txtCushionTime").val(10);
});
$("#txtCushionTime").on("input", function () {

    let value = $(this).val();

    // Allow empty while typing
    if (value === "")
        return;

    value = parseInt(value);

    if (isNaN(value) || value < 0 || value > 50) {
        alert("Cushion Time should be between 0 and 50%.");
        $(this).val(10);
    }
});
var stoppingData = {
    woStoppingOprIds: {},     // { woId: oprListId }
    oprStoppingMcWaitIds: {}  // { oprListId: mcWaitListId }
};

var P1CountFilterIds = {};

function bindWoCount(cellId, data, partType, filterKey) {

    const filteredData = data.filter(
        workOrder => workOrder.partType === partType
    );

    P1CountFilterIds[filterKey] = filteredData.map(
        workOrder => String(workOrder.woId)
    );

    const cell = $('#' + cellId);
    const count = filteredData.length;

    if (count > 0) {
        cell.html(
            `<a href="#" class="P1WoCountLink"
                data-filter="${filterKey}"  style="text-decoration: underline;">${count}</a>`
        );
    } else {
        cell.text('0');
    }
}
$(document).on('click', '.P1WoCountLink', function (e) {

    e.preventDefault();

    const filterKey = $(this).data('filter');

    // Save the selected filter
    window.P1SelectedCountFilter = filterKey;

    // Set the Part Type dropdown
    const isAssembly = filterKey.endsWith('Assy');

    $('#P1SearchPartType').val(isAssembly ? '2' : '3');

    // Open the existing popup
    
    $('#Popup1').modal('show');
 

    // Load the grid with the selected filter
   // loadWoWaitlist(filterKey);
});

$('#Popup1').on('hidden.bs.modal', function () {

    // Reset the selected count filter
    window.P1SelectedCountFilter = null;

    // Reset dropdown filters
    $('#P1SearchWoStatus').val('0');
    $('#P1SearchPartDesc').val('');
    $('#P1SearchPartNo').val('');
    $('#P1SearchCustomer').val('');
    $('#P1SearchPartType').val('0');
    $('#P1SearchHold').prop('checked', false);

    // Clear the grid
    $('#P1Grid tbody').empty();
});



function landingPage() {
    const today = new Date();
    $("#preloaderblurred").show();
    //api.getbulk("/WorkOrder/GetAllReadyforProductionWo").then((data) => {
    //    const count = data.length;
    //    const AssyCount = data.filter((salesOrder) => salesOrder.partType === 2 && salesOrder.parentWoId === 0 ).length;
    //    const CmpCount = data.filter((salesOrder) => salesOrder.partType === 1 && salesOrder.parentWoId === 0).length;
    //    const ChildAssyCount = data.filter((salesOrder) => salesOrder.partType === 2  ).length;
    //    const ChildCmpCount = data.filter((salesOrder) => salesOrder.partType === 1 ).length;
    //    $('#ReadAssy').text(AssyCount);
    //    $('#ReadCMp').text(CmpCount);
    //    $('#InMcQueRAssy').text('0');
    //    $('#InMcQueRCmp').text('0');
    //    $("#preloaderblurred").hide();
    //}).catch((error) => {
    //    $("#preloaderblurred").hide();
    //});
    api.getbulk("/WorkOrder/GetAllproductionWithMaterailavailableFreezed")
        .then((data) => {
            bindWoCount('ReadAssy', data, 2, 'ReadAssy');
            bindWoCount('ReadCMp', data, 1, 'ReadCMp');
        });

    api.getbulk("/WorkOrder/GetAllproductionWithoutMaterailavailableFreezed")
        .then((data) => {
            bindWoCount('WAssy', data, 2, 'WAssy');
            bindWoCount('WCmp', data, 1, 'WCmp');
        });

    api.getbulk("/WorkOrder/GetAllproductionWithMaterailavailable")
        .then((data) => {
            bindWoCount('RwkAssy', data, 2, 'RwkAssy');
            bindWoCount('RwkCmp', data, 1, 'RwkCmp');
        });

    api.getbulk("/WorkOrder/GetAllproductionWithoutMaterailavailable")
        .then((data) => {
            bindWoCount('NonAssy', data, 2, 'NonAssy');
            bindWoCount('InMcQueNon', data, 1, 'InMcQueNon');
        });
    //api.getbulk("/WorkOrder/GetAllproductionWithMaterailavailableFreezed").then((data) => {
        
    //    const AssyCount = data.filter((workOrder) => workOrder.partType === 2).length;
    //    const CmpCount = data.filter((workOrder) => workOrder.partType === 1).length;
       
    //    $('#ReadAssy').text(AssyCount);
    //    $('#ReadCMp').text(CmpCount);
        
    //    $("#preloaderblurred").hide();
    //}).catch((error) => {
    //    $("#preloaderblurred").hide();
    //});
    //api.getbulk("/WorkOrder/GetAllproductionWithoutMaterailavailableFreezed").then((data) => {

    //    const AssyCount = data.filter((workOrder) => workOrder.partType === 2).length;
    //    const CmpCount = data.filter((workOrder) => workOrder.partType === 1).length;

    //    $('#WAssy').text(AssyCount);
    //    $('#WCmp').text(CmpCount);

    //    $("#preloaderblurred").hide();
    //}).catch((error) => {
    //    $("#preloaderblurred").hide();
    //});
    //api.getbulk("/WorkOrder/GetAllRwk_List").then((data) => {
    //    const AssyCount = data.filter((workOrder) => workOrder.partType === 1).length;
    //    const CmpCount = data.filter((workOrder) => workOrder.partType === 2).length;
    //    $('#RwkAssy').text(AssyCount);
    //    $('#RwkCmp').text(CmpCount);
    //}).catch((error) => {
    //});
    //api.getbulk("/WorkOrder/GetAllproductionWithMaterailavailable").then((data) => {
    //    const AssyCount = data.filter((workOrder) => workOrder.partType === 2).length;
    //    const CmpCount = data.filter((workOrder) => workOrder.partType === 1).length;
    //    $('#RwkAssy').text(AssyCount);
    //    $('#RwkCmp').text(CmpCount);
    //}).catch((error) => {
    //});
    //api.getbulk("/WorkOrder/GetAllNon_Plan_Wk_List").then((data) => {
    //    $('#NonAssy').text(data.length);
    //}).catch((error) => {
    //});
    //api.getbulk("/WorkOrder/GetAllproductionWithoutMaterailavailable").then((data) => {
    //    const AssyCount = data.filter((workOrder) => workOrder.partType === 2).length;
    //    const CmpCount = data.filter((workOrder) => workOrder.partType === 1).length;
    //    $('#NonAssy').text(AssyCount);
    //    $('#InMcQueNon').text(CmpCount);
    //}).catch((error) => {
    //});
    api.getbulk("/WorkOrder/GetAllWO_Wait_List").then((data) => {
        //console.log(data);
        const AssyCount = data.filter(workOrder =>
            workOrder.planStartStr &&
            workOrder.planEndStr &&
            workOrder.plan_Start_Date &&
            workOrder.plan_End_Date &&
            workOrder.plan_Simul_Qnty
        ).length;
        if (AssyCount > 0) {
            $("#selectwoProdBtn").prop("disabled", false);
        } else {
            $("#selectwoProdBtn").prop("disabled", false);
        }
        //$('#NonAssy').text(data.length);
    }).catch((error) => {
    });
}

async function showPopup11() {
    const popup = document.querySelector('#Popup11');

    if (popup) {
        // Execute the code right before displaying the popup
        popup.style.overflow = 'auto';
        popup.style.display = 'block';
        popup.style.opacity = '1';

        const data = {};
        const popupStyles = window.getComputedStyle(popup);
        data.popupStyles = {
            overflow: popupStyles.overflow,
            height: popupStyles.height,
            display: popupStyles.display,
            position: popupStyles.position,
            overflowY: popupStyles.overflowY,
            overflowX: popupStyles.overflowX,
        };
        data.scrollHeight = popup.scrollHeight;
        data.clientHeight = popup.clientHeight;
    }
}
async function showPopup10() {
    const popup = document.querySelector('#PopupNC10');

    if (popup) {
        // Execute the code right before displaying the popup
        popup.style.overflow = 'auto';
        popup.style.display = 'block';
        popup.style.opacity = '1';

        const data = {};
        const popupStyles = window.getComputedStyle(popup);
        data.popupStyles = {
            overflow: popupStyles.overflow,
            height: popupStyles.height,
            display: popupStyles.display,
            position: popupStyles.position,
            overflowY: popupStyles.overflowY,
            overflowX: popupStyles.overflowX,
        };
        data.scrollHeight = popup.scrollHeight;
        data.clientHeight = popup.clientHeight;
    }
}
$(document).ready(function () {
    loadWO();
    loadProcPlan();
    landingPage();
    $("#UpdateSimulaion").on("click", function () {
        isDataSaved = false;
        $('#preloadersim').show();
        $.ajax({
            type: "POST",
            url: '/WorkOrder/UpdateCurrentProductionStatus',
            contentType: "application/json; charset=utf-8",
            headers: { 'Content-Type': 'application/json' },
            success: function (result) {
                console.log("Success:", result);
                isDataSaved = true;
                $('#preloadersim').hide();
            },
            error: function (xhr, status, error) {
                console.error("Error:", error);
                alert("Simulation failed ");
            },
            complete: function () {
                // This always runs after success or error
                $('#preloadersim').hide();
            }
        });
    });
    $("#simulate").secureClick(function () {
        var value = $("#txtCushionTime").val().trim();

        if (value === "") {
            cushionPercent = 10.0;
            $("#txtCushionTime").val(10);
        }
        else {
            cushionPercent = parseFloat(value);

            if (isNaN(cushionPercent) || cushionPercent < 0 || cushionPercent > 50) {
                alert("Cushion Time should be between 0 and 50%.");
                cushionPercent = 10.0;
                $("#txtCushionTime").val(10);
                return;
            }
        }
        alert("Simulation Has Started");

        isDataSaved = false;
        $('#preloadersim').show();

        $.ajax({
            type: "POST",
            url: "/WorkOrder/SimulateWO",
            data: {
                cushionPercent: cushionPercent
            },
            success: function (result) {
                alert(result.message);

                isDataSaved = true;

                

                loadSimulationWos();
            },
            error: function (xhr, status, error) {
                console.log(xhr.responseText);
                console.error(error);
                alert("Simulation Failed");
            },
            complete: function () {
                $('#preloadersim').hide();
            }
        });

    });
    //$("#P1Simulate").secureClick( function () {
    //    let selectedWOs = [];

    //    $(".P1gridChk:checked").each(function () {
    //        let ppid = $(this).data("workorderid");  // you can also use data("workorderid") etc.
    //        selectedWOs.push(ppid);
    //    });

    //    if (selectedWOs.length === 0) {
    //        alert("Please select at least one Work Order to simulate.");
    //        return;
    //    }
    //    alert('Simulation Has Started');
    //    isDataSaved = false;
    //    $('#preloadersim').show();
    //    return $.ajax({
    //        type: "POST",
    //        url: '/WorkOrder/SimulateWOAllocation',
    //        contentType: "application/json; charset=utf-8",
    //        headers: { 'Content-Type': 'application/json' },
    //        data: JSON.stringify(selectedWOs),
    //        dataType: "json",
    //        success: function (result) {
    //            alert(result.message);
    //            isDataSaved = true;
    //            $("#Popup1").modal("hide");
    //            $('#preloadersim').hide();
    //            loadSimulationWos();
    //        },
    //        error: function (xhr, status, error) {
    //            console.error("Error:", error);
    //            alert("Simulation failed ");
    //        },
    //        complete: function () {
    //            // This always runs after success or error
    //            $('#preloadersim').hide();
    //        }
    //    });
    //});
    $("#PauseBtn").hide();
    $("#CountinueBtn").hide();
    $("#CancelBtn").hide();
    $('#SimulationCancelBtn').on('click', function () {
        if (confirm("Are you sure you want to cancel the simulation?")) {
            $.post("/WorkOrder/StopSimulation", function (res) {
                alert(res);
                $('#preloadersim').hide(); // hide spinner immediately
                isDataSaved = true;
                loadSimulationWos();
            });
        }
    });
    $('#CountinueBtn').on('click', function () {
        isDataSaved = false;
        $('#preloadersim').show();
        $.post("/WorkOrder/ResumeSimulation", function (res) {
            alert(res);
        });
    });
    $('#P1SelectAll').on('change', function () {
        var isChecked = $(this).is(':checked');
        $('#P1Grid').find('.P1gridChk').prop('checked', isChecked);
    });
    $('#P1Grid').on('change', '.P1gridChk', function () {
        if (!$(this).is(':checked')) {
            $('#P1SelectAll').prop('checked', false);
        } else if ($('.P1gridChk:checked').length === $('.P1gridChk').length) {
            $('#P1SelectAll').prop('checked', true);
        }
    });
    $('#SimulationPauseBtn').on('click', function () {
        if (confirm("Are you sure you want to pause the simulation?")) {
            $.post("/WorkOrder/PauseSimulation", function (res) {
                $('#preloadersim').hide();
                $("#CancelBtn").show(); // show Resume button
                $("#CountinueBtn").show(); // show Resume button
                $("#Popup1").modal("hide");
                loadSimulationWos();
                alert(res);
            });
        }
    });

    $('#Popup8').on('show.bs.modal', function (event) {
        loadNonWrkList();
        loadMachinceType();
        loadMachinceList();
    });
    $('#Popup81').on('hide.bs.modal', function (event) {
        document.getElementById('Popup8').style.filter = 'none';
        var P81MachinceSel2 = document.getElementById('P81MachinceSel2');
        P81MachinceSel2.style.border = '';
        var P81MachinceSel1 = document.getElementById('P81MachinceSel1');
        P81MachinceSel1.style.border = '';
        var P81WorkDesc = document.getElementById('P81WorkDesc');
        P81WorkDesc.style.border = '';
        var P81NonPlanType = document.getElementById('P81NonPlanType');
        P81NonPlanType.style.border = '';
        var P81ReqStartDate = document.getElementById('P81ReqStartDate');
        P81ReqStartDate.style.border = '';
        var P81ReqStartTime = document.getElementById('P81ReqStartTime');
        P81ReqStartTime.style.border = '';
        var P81ReqDur = document.getElementById('P81ReqDur');
        P81ReqDur.style.border = '';
        var P81ActDate1 = document.getElementById('P81ActDate1');
        P81ActDate1.style.border = '';
        var P81ActTime1 = document.getElementById('P81ActTime1');
        P81ActTime1.style.border = '';
        var P81CloseCom1 = document.getElementById('P81CloseCom1');
        P81CloseCom1.style.border = '';
        var P81ActEndDate1 = document.getElementById('P81ActEndDate1');
        P81ActEndDate1.style.border = '';
        var P81ActEndTime1 = document.getElementById('P81ActEndTime1');
        P81ActEndTime1.style.border = '';
        var P81ActDur = document.getElementById('P81ActDur');
        P81ActDur.style.border = '';
        if (isP81Modified) {
            event.preventDefault();
            $("#openfrom").val("P81");
            $("#ErrorMessage1").modal("show");
        }
    });
    $('#Popup81').on('show.bs.modal', function (event) {
        document.getElementById('Popup8').style.filter = 'blur(5px)';
        $("#Div2Act").hide();
        $("#Div3Close").hide();
        $("#Div2Acthr").hide();
        $("#Div3Closehr").hide();
        var relatedTarget = $(event.relatedTarget);
        var id = relatedTarget.data("id");
        var mcid = relatedTarget.data("mcid");
        var mcname = relatedTarget.data("mcname");
        var shopname = relatedTarget.data("shopname");
        var nontype = relatedTarget.data("nontype");
        var reqddur = relatedTarget.data("reqddur");
        var reqddate = relatedTarget.data("reqddate");
        var workdesc = relatedTarget.data("workdesc");
        var actstartdate = relatedTarget.data("actstartdate"); 
        var actdur = relatedTarget.data("actdur");
        var actenddate = relatedTarget.data("actenddate");
        var closecom = relatedTarget.data("closecom");
        $("#P81ActDur").val(actdur).prop("readonly", true);

        $("#P81NonPlandId").val(id);
        $("#P81MachinceId").val(mcid);
        $("#P81MachinceSel2").val(mcname);
        $("#P81MachinceSel1").val(shopname);
        $("#P81WorkDesc").val(workdesc);
        $("#P81NonPlanType").val(nontype);
        if (reqddate) {
            var parts = reqddate.split("T");
            var datePart = parts[0];                // "2025-06-09"
            var timePart = parts[1].substring(0, 5); // "12:00" (first 5 chars of "12:00:00")

            $("#P81ReqStartDate").val(datePart);
            $("#P81ReqStartTime").val(timePart);
        }
        $("#P81ReqDur").val(reqddur);
        if (closecom === null || !closecom) {
            $("#Div3Close").hide();
            $("#Div3Closehr").hide()
        } else {
            $("#Div3Close").hide();
            $("#Div3Closehr").hide();
            $("#P81CloseCom1").val(closecom);
            $("#P81ActDur").val(actdur).prop("readonly", true);
            if (actenddate) {
                var eparts = actenddate.split("T");
                var edatePart = eparts[0];                // "2025-06-09"
                var etimePart = eparts[1].substring(0, 5); // "12:00" (first 5 chars of "12:00:00")

                $("#P81ActEndDate1").val(edatePart);
                $("#P81ActEndTime1").val(etimePart);
            }
        }
        if (!actstartdate) {
            $("#P81MachinceSel2").val(mcname).prop("readonly", true);
            $("#P81MachinceSel1").val(shopname).prop("readonly", true);
            $("#P81WorkDesc").val(workdesc).prop("readonly", false);
            $("#P81NonPlanType").val(0).prop("readonly", false);
            $("#P81NonPlanType").css("pointer-events", "").css("background-color", "");
            let now = new Date();
            var datePart = now.toISOString().split("T")[0];       
            var timePart = now.toTimeString().substring(0, 5);
            $("#P81ReqStartDate").val(datePart).prop("readonly", false);
            $("#P81ReqStartTime").val(timePart).prop("readonly", false);
            $("#P81ReqDur").val('').prop("readonly", false);
            $("#P81Save1").prop("disabled", false);
            $("#P81Select").prop("disabled", false);

        } else if (actstartdate === "0001-01-01T00:00:00") {
            $("#Div2Act").hide();
            $("#Div2Acthr").hide();

            $("#P81MachinceSel2").val(mcname).prop("readonly", true);
            $("#P81MachinceSel1").val(shopname).prop("readonly", true);
            $("#P81WorkDesc").val(workdesc).prop("readonly", true);
            $("#P81NonPlanType").val(nontype).prop("readonly", true);
            $("#P81NonPlanType").css("pointer-events", "none").css("background-color", "#e9ecef");
            let now = new Date();
            var datePart = now.toISOString().split("T")[0];        // today's date
            var timePart = now.toTimeString().substring(0, 5);      // current time

            $("#P81ReqStartDate").val(datePart).prop("readonly", true);
            $("#P81ReqStartTime").val(timePart).prop("readonly", true);
            $("#P81ReqDur").prop("readonly", true);   // Assuming duration = timePart?
            $("#P81Select").prop("disabled", true);
            $("#P81Save1").prop("disabled", true);

            $("#P81ActDate1").val(datePart).prop("readonly", false);
            $("#P81ActTime1").val(timePart).prop("readonly", false);
            $("#P81Save2").prop("disabled", false);
            if (reqddate) {
                var parts = reqddate.split("T");
                var rdatePart = parts[0];                // "2025-06-09"
                var rtimePart = parts[1].substring(0, 5); // "12:00" (first 5 chars of "12:00:00")

                $("#P81ReqStartDate").val(rdatePart);
                $("#P81ReqStartTime").val(rtimePart);
            }
        } else {
            // actstartdate has a real value – use it to prefill fields
            $("#Div2Act").hide();
            $("#Div2Acthr").hide();
            $("#Div3Close").hide();
            $("#Div3Closehr").hide();
            var parts = actstartdate.split("T");
            var datePart = parts[0];                // e.g., "2025-06-09"
            var timePart = parts[1].substring(0, 5); // e.g., "12:00"

            $("#P81MachinceSel2").val(mcname).prop("readonly", true);
            $("#P81MachinceSel1").val(shopname).prop("readonly", true);
            $("#P81WorkDesc").val(workdesc).prop("readonly", true);
            $("#P81NonPlanType").val(nontype).prop("readonly", true);
            $("#P81NonPlanType").css("pointer-events", "none").css("background-color", "#e9ecef");
            if (reqddate) {
                var parts = reqddate.split("T");
                var rdatePart = parts[0];                // "2025-06-09"
                var rtimePart = parts[1].substring(0, 5); // "12:00" (first 5 chars of "12:00:00")

                $("#P81ReqStartDate").val(rdatePart).prop("readonly", true);
                $("#P81ReqStartTime").val(rtimePart).prop("readonly", true);
            }
            $("#P81ReqDur").prop("readonly", true); // if duration is same as timePart?
            $("#P81Select").prop("disabled", true);
            $("#P81Save1").prop("disabled", true);
            $("#P81Save2").prop("disabled", true);

            $("#P81ActDate1").val(datePart).prop("readonly", true);
            $("#P81ActTime1").val(timePart).prop("readonly", true);
        }

        //loadMachinceType();
    });
    $('#Popup82').on('show.bs.modal', function (event) {
        document.getElementById('Popup81').style.filter = 'blur(5px)';
        //loadMachinceType();
    });
    $('#Popup82').on('hidden.bs.modal', function (event) {
        document.getElementById('Popup81').style.filter = 'none';
        $("#P82McType").val('0');
        $("#P82Shop").val('0');
    });
    $("#P82McType").on("change", function () {
        var selectedValue = $(this).val();
        if (selectedValue == "0") {
            $("#P82Grid tbody tr").show();
        }
        else {
            selectedValue = selectedValue.toLowerCase();
            $("#P82Grid tbody tr").filter(function () {
                $(this).toggle($(this.children[1]).text().toLowerCase().indexOf(selectedValue) > -1)
            });// show only the filtered rows
        }
    });
    $("#P82Shop").on("change", function () {
        var selectedValue = $(this).val();
        if (selectedValue == "0") {
            $("#P82Grid tbody tr").show();
        }
        else {
            selectedValue = selectedValue.toLowerCase();
            $("#P82Grid tbody tr").filter(function () {
                $(this).toggle($(this.children[2]).text().toLowerCase().indexOf(selectedValue) > -1)
            });// show only the filtered rows
        }
    });
    $("#P82Select").on("click", function () {
        $("#Popup82").modal("hide");
    });

    $('#Popup82').on('show.bs.modal', function (event) {
        document.getElementById('Popup14').style.filter = 'blur(5px)';
        //loadMachinceType();
    });
    $('#Popup82').on('hidden.bs.modal', function (event) {
        document.getElementById('Popup14').style.filter = 'none';
        $("#P92McType").val('0');
        $("#P92Shop").val('0');
    });
    $("#P92McType").on("change", function () {
        var selectedValue = $(this).val();
        if (selectedValue == "0") {
            $("#P92Grid tbody tr").show();
        }
        else {
            selectedValue = selectedValue.toLowerCase();
            $("#P92Grid tbody tr").filter(function () {
                $(this).toggle($(this.children[1]).text().toLowerCase().indexOf(selectedValue) > -1)
            });// show only the filtered rows
        }
    });
    $("#P92Shop").on("change", function () {
        var selectedValue = $(this).val();
        if (selectedValue == "0") {
            $("#P92Grid tbody tr").show();
        }
        else {
            selectedValue = selectedValue.toLowerCase();
            $("#P92Grid tbody tr").filter(function () {
                $(this).toggle($(this.children[2]).text().toLowerCase().indexOf(selectedValue) > -1)
            });// show only the filtered rows
        }
    });
    $("#P92Select").on("click", function () {
        $("#Popup92").modal("hide");
    });



    $("#ErBtn1").on('click', function (event) {
        if ($("#openfrom").val() === "P81") {
            var P81ActDate1 = $("#P81ActDate1").val();
            var P81ActEndDate1 = $("#P81ActEndDate1").val();
            if (P81ActDate1.length === 0)  {
                $("#P81Save1").click();
            } else if (P81ActEndDate1.length === 0){
                $("#P81Save2").click();
            } else {
                $("#P81Save3").click();
            }
        } else if ($("#openfrom").val() === "P26") {
            $("#P26Save").click();
        }
        else if ($("#openfrom").val() === "P14") {
          

            var P14ActDate1 = $("#P14ActDate1").val();
            var P14ActEndDate1 = $("#P14ActEndDate1").val();
            if (P14ActDate1.length === 0) {
                $("#P14Save1").click();
            } else if (P14ActEndDate1.length === 0) {
                $("#P14Save2").click();
            } else {
                $("#P14Save3").click();
            }
        }
        $("#ErrorMessage1").modal("hide");
    });
    $("#ErBtn2").on('click', function (event) {
        $("#ErrorMessage1").modal("hide");
    });
    $("#ErBtn3").on('click', function (event) {
        isP81Modified = false;
        closeP26 = 1;
        $("#Popup81").modal("hide");
        $("#Popup26").modal("hide");
        isP14Modified = false;
        $("#Popup14").modal("hide");
        $("#ErrorMessage1").modal("hide");
    });
    $("#P81Save1").secureClick( function (event) {
        var P81NonPlandId = parseInt($("#P81NonPlandId").val());
        var P81MachinceId = parseInt($("#P81MachinceId").val());
        var P81NonPlanType = parseInt($("#P81NonPlanType").val());
        var P81WorkDesc = $("#P81WorkDesc").val();
        var P81ReqStartDate = $("#P81ReqStartDate").val();
        var P81ReqStartTime = $("#P81ReqStartTime").val();
        var P81ReqDur = $("#P81ReqDur").val();
        if (isNaN(P81MachinceId) || P81MachinceId === 0) {
            var newNamevalidate = document.getElementById('P81MachinceSel1');
            newNamevalidate.style.border = '2px solid red';
            var newNamevalidate = document.getElementById('P81MachinceSel2');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81MachinceSel1');
            newNamevalidate.style.border = '';
            var newNamevalidate = document.getElementById('P81MachinceSel2');
            newNamevalidate.style.border = '';
        }
        if (P81WorkDesc.length === 0) {
            var newNamevalidate = document.getElementById('P81WorkDesc');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81WorkDesc');
            newNamevalidate.style.border = '';
        }
        if (isNaN(P81NonPlanType) || P81NonPlanType === 0) {
            var newNamevalidate = document.getElementById('P81NonPlanType');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81NonPlanType');
            newNamevalidate.style.border = '';
        }
        if (P81ReqStartDate.length === 0) {
            var newNamevalidate = document.getElementById('P81ReqStartDate');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81ReqStartDate');
            newNamevalidate.style.border = '';
        }
        if (P81ReqStartTime.length === 0) {
            var newNamevalidate = document.getElementById('P81ReqStartTime');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81ReqStartTime');
            newNamevalidate.style.border = '';
        }
        if (P81ReqDur.length === 0) {
            var newNamevalidate = document.getElementById('P81ReqDur');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            const durParts = P81ReqDur.split(":");
            let durValid = false;

            if (durParts.length === 2) {
                const hours = parseInt(durParts[0], 10);
                const minutes = parseInt(durParts[1], 10);

                // Check if valid numbers and not both zero
                if (!isNaN(hours) && !isNaN(minutes) && (hours > 0 || minutes > 0)) {
                    durValid = true;
                }
            }

            if (!durValid) {
                var durInput = document.getElementById('P81ReqDur');
                durInput.style.border = '2px solid red';
                alert("Please enter a valid Required Duration (not 00:00)");
                return false;
            } else {
                document.getElementById('P81ReqDur').style.border = '';
            }

            var newNamevalidate = document.getElementById('P81ReqDur');
            newNamevalidate.style.border = '';
        }
        var combinedDateTimeStr = P81ReqStartDate + "T" + P81ReqStartTime;
        var plannedDateTime = new Date(combinedDateTimeStr);
        var now = new Date();
        if (plannedDateTime <= now) {
            alert("Required Start Date / Time  must be greater than the Today's Date / Time.");
            return;
        }
        if (isNaN(P81NonPlandId)) {
            P81NonPlandId = 0;
        }
        var formdata = {
            non_Plan_Wk_ListId: P81NonPlandId,
            mc_Id: P81MachinceId,
            non_Plan_Wk_Type: P81NonPlanType,
            plan_start_time: combinedDateTimeStr,
            plan_Duration: P81ReqDur,
            work_Description: P81WorkDesc
        };
        return api.post("/WorkOrder/PostNon_Plan_Wk_ListFirsttime", formdata).then((data) => {
            alert("Non Plan Work Saved");
            isP81Modified = false;
            $("#Popup81").modal("hide");
            loadNonWrkList();
        }).catch((error) => {
            console.log(error);
        });

    });
    $("#P81Save2").on('click', function (event) {
        var P81NonPlandId = parseInt($("#P81NonPlandId").val());
        var P81MachinceId = parseInt($("#P81MachinceId").val());
        var P81NonPlanType = parseInt($("#P81NonPlanType").val());
        var P81WorkDesc = $("#P81WorkDesc").val();
        var P81ReqStartDate = $("#P81ReqStartDate").val();
        var P81ReqStartTime = $("#P81ReqStartTime").val();
        var P81ReqDur = $("#P81ReqDur").val();
        var P81ActDate1 = $("#P81ActDate1").val();
        var P81ActTime1 = $("#P81ActTime1").val();
        if (isNaN(P81MachinceId) || P81MachinceId === 0) {
            var newNamevalidate = document.getElementById('P81MachinceSel1');
            newNamevalidate.style.border = '2px solid red';
            var newNamevalidate = document.getElementById('P81MachinceSel2');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81MachinceSel1');
            newNamevalidate.style.border = '';
            var newNamevalidate = document.getElementById('P81MachinceSel2');
            newNamevalidate.style.border = '';
        }
        if (P81WorkDesc.length === 0) {
            var newNamevalidate = document.getElementById('P81WorkDesc');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81WorkDesc');
            newNamevalidate.style.border = '';
        }
        if (isNaN(P81NonPlanType) || P81NonPlanType === 0) {
            var newNamevalidate = document.getElementById('P81NonPlanType');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81NonPlanType');
            newNamevalidate.style.border = '';
        }
        if (P81ReqStartDate.length === 0) {
            var newNamevalidate = document.getElementById('P81ReqStartDate');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81ReqStartDate');
            newNamevalidate.style.border = '';
        }
        if (P81ReqStartTime.length === 0) {
            var newNamevalidate = document.getElementById('P81ReqStartTime');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81ReqStartTime');
            newNamevalidate.style.border = '';
        }
        if (P81ReqDur.length === 0) {
            var newNamevalidate = document.getElementById('P81ReqDur');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81ReqDur');
            newNamevalidate.style.border = '';
        }
        if (P81ActDate1.length === 0) {
            var newNamevalidate = document.getElementById('P81ActDate1');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81ActDate1');
            newNamevalidate.style.border = '';
        }
        if (P81ActTime1.length === 0) {
            var newNamevalidate = document.getElementById('P81ActTime1');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81ActTime1');
            newNamevalidate.style.border = '';
        }
        var combinedDateTimeStr = P81ReqStartDate + "T" + P81ReqStartTime;
        var actcombinedDateTimeStr = P81ActDate1 + "T" + P81ActTime1;
        var plannedDateTime = new Date(combinedDateTimeStr);
        var actualDateTime = new Date(actcombinedDateTimeStr);

        if (actualDateTime <= plannedDateTime) {
            alert("Actual Start Date / Time should be greater than Required Start Date / Time .");
            return false;
        }
        if (isNaN(P81NonPlandId)) {
            P81NonPlandId = 0;
        }
        var formdata = {
            non_Plan_Wk_ListId: P81NonPlandId,
            mc_Id: P81MachinceId,
            non_Plan_Wk_Type: P81NonPlanType,
            plan_start_time: combinedDateTimeStr,
            plan_Duration: P81ReqDur,
            work_Description: P81WorkDesc,
            actual_Start_Time: actcombinedDateTimeStr
        };
        api.post("/WorkOrder/PostNon_Plan_Wk_List", formdata).then((data) => {
            alert("Non Plan Work Saved");
            isP81Modified = false;
            $("#Popup81").modal("hide");
            loadNonWrkList();
        }).catch((error) => {
            console.log(error);
        });

    });
    $("#P81Save3").on('click', function (event) {
        var P81NonPlandId = parseInt($("#P81NonPlandId").val());
        var P81MachinceId = parseInt($("#P81MachinceId").val());
        var P81NonPlanType = parseInt($("#P81NonPlanType").val());
        var P81WorkDesc = $("#P81WorkDesc").val();
        var P81ReqStartDate = $("#P81ReqStartDate").val();
        var P81ReqStartTime = $("#P81ReqStartTime").val();
        var P81ReqDur = $("#P81ReqDur").val();
        var P81ActDate1 = $("#P81ActDate1").val();
        var P81ActTime1 = $("#P81ActTime1").val();
        var P81CloseCom1 = $("#P81CloseCom1").val();
        var P81ActEndDate1 = $("#P81ActEndDate1").val();
        var P81ActEndTime1 = $("#P81ActEndTime1").val();
        var P81ActDur = $("#P81ActDur").val();
        if (isNaN(P81MachinceId) || P81MachinceId === 0) {
            var newNamevalidate = document.getElementById('P81MachinceSel1');
            newNamevalidate.style.border = '2px solid red';
            var newNamevalidate = document.getElementById('P81MachinceSel2');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81MachinceSel1');
            newNamevalidate.style.border = '';
            var newNamevalidate = document.getElementById('P81MachinceSel2');
            newNamevalidate.style.border = '';
        }
        if (P81WorkDesc.length === 0) {
            var newNamevalidate = document.getElementById('P81WorkDesc');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81WorkDesc');
            newNamevalidate.style.border = '';
        }
        if (isNaN(P81NonPlanType) || P81NonPlanType === 0) {
            var newNamevalidate = document.getElementById('P81NonPlanType');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81NonPlanType');
            newNamevalidate.style.border = '';
        }
        if (P81ReqStartDate.length === 0) {
            var newNamevalidate = document.getElementById('P81ReqStartDate');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81ReqStartDate');
            newNamevalidate.style.border = '';
        }
        if (P81ReqStartTime.length === 0) {
            var newNamevalidate = document.getElementById('P81ReqStartTime');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81ReqStartTime');
            newNamevalidate.style.border = '';
        }
        if (P81ReqDur.length === 0) {
            var newNamevalidate = document.getElementById('P81ReqDur');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81ReqDur');
            newNamevalidate.style.border = '';
        }
        if (P81ActDate1.length === 0) {
            var newNamevalidate = document.getElementById('P81ActDate1');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81ActDate1');
            newNamevalidate.style.border = '';
        }
        if (P81ActTime1.length === 0) {
            var newNamevalidate = document.getElementById('P81ActTime1');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81ActTime1');
            newNamevalidate.style.border = '';
        }
        if (P81CloseCom1.length === 0) {
            var newNamevalidate = document.getElementById('P81CloseCom1');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81CloseCom1');
            newNamevalidate.style.border = '';
        }
        if (P81ActEndDate1.length === 0) {
            var newNamevalidate = document.getElementById('P81ActEndDate1');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81ActEndDate1');
            newNamevalidate.style.border = '';
        }
        if (P81ActEndTime1.length === 0) {
            var newNamevalidate = document.getElementById('P81ActEndTime1');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81ActEndTime1');
            newNamevalidate.style.border = '';
        }
        if (P81ActDur.length === 0) {
            var newNamevalidate = document.getElementById('P81ActDur');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P81ActDur');
            newNamevalidate.style.border = '';
        }
        var combinedDateTimeStr = P81ReqStartDate + "T" + P81ReqStartTime;
        var actcombinedDateTimeStr = P81ActDate1 + "T" + P81ActTime1;
        var actendcombinedDateTimeStr = P81ActEndDate1 + "T" + P81ActEndTime1;
        if (isNaN(P81NonPlandId)) {
            P81NonPlandId = 0;
        }
        var formdata = {
            non_Plan_Wk_ListId: P81NonPlandId,
            mc_Id: P81MachinceId,
            non_Plan_Wk_Type: P81NonPlanType,
            plan_start_time: combinedDateTimeStr,
            plan_Duration: P81ReqDur,
            work_Description: P81WorkDesc,
            actual_Start_Time: actcombinedDateTimeStr,
            actual_end_Time: actendcombinedDateTimeStr,
            closure_Comment: P81CloseCom1,
            actual_Duration: P81ActDur
        };
        api.post("/WorkOrder/PostNon_Plan_Wk_List", formdata).then((data) => {
            alert("Non Plan Work Saved");
            isP81Modified = false;
            loadNonWrkList();
            $("#Popup81").modal("hide");
        }).catch((error) => {
            console.log(error);
        });

    });
    $('#Popup81 input, #Popup81 textarea, #Popup81 select').on('change input', function () {
        isP81Modified = true;
    });

    // Reset flag on Save buttons
    $('#P81Save1, #P81Save2, #P81Save3').on('click', function () {
        isP81Modified = false;
    });
    $('#Popup14 input, #Popup14 textarea, #Popup14 select').on('change input', function () {
        isP14Modified = true;
    });

    // Reset flag on Save buttons
    $('#P14Save1, #P14Save2, #P14Save3').on('click', function () {
        isP14Modified = false;
    });
    $('#P11Save1, #P81Save2, #P11Save3').on('click', function () {
        isP11Modified = false;
    });
    $('#P81ActEndDate1, #P81ActEndTime1').on('change', function () {
        calculateActualDuration();
    });
    $('#P14ActEndDate1, #P14ActEndTime1').on('change', function () {
        calculateActualDurationnotavailable();
    });
    $('#P11ActEndDate1, #P11ActEndTime1').on('change', function () {
        calculateActualDurationP11();
    });

    $('#Popup10').on('show.bs.modal', function (event) {
        loadReworkList();
        loadMachinceType();
        loadMachinceList();
    });
    loadSimulationWos();
    $("#P81Select").on('click', function (event) {
        mcAdd = 0;
    });
    $("#P14Select").on('click', function (event) {
        mcNotAdd = 0;
    });
    $("#P11Select").on('click', function (event) {
        mcAdd = 11;
    });
    $('#Popup11').on('hide.bs.modal', function (event) {
        document.getElementById('Popup10').style.filter = 'none';
        var P81MachinceSel2 = document.getElementById('P11MachinceSel2');
        P81MachinceSel2.style.border = '';
        var P81MachinceSel1 = document.getElementById('P11MachinceSel1');
        P81MachinceSel1.style.border = '';
        var P81ReqStartDate = document.getElementById('P11ReqDt');
        P81ReqStartDate.style.border = '';
        var P81ReqStartTime = document.getElementById('P11RqTime');
        P81ReqStartTime.style.border = '';
        var P81ReqDur = document.getElementById('P11ReqDur');
        P81ReqDur.style.border = '';
        var P81ActDate1 = document.getElementById('P11ActDate1');
        P81ActDate1.style.border = '';
        var P81ActTime1 = document.getElementById('P11ActTime1');
        P81ActTime1.style.border = '';
        var P81CloseCom1 = document.getElementById('P11CloseCom');
        P81CloseCom1.style.border = '';
        var P81ActEndDate1 = document.getElementById('P11ActEndDate1');
        P81ActEndDate1.style.border = '';
        var P81ActEndTime1 = document.getElementById('P11ActEndTime1');
        P81ActEndTime1.style.border = '';
        var P81ActDur = document.getElementById('P11ActDur');
        P81ActDur.style.border = '';
        if (isP11Modified) {
            event.preventDefault();
            $("#openfrom").val("P81");
            $("#ErrorMessage1").modal("show");
        }
    });
    $('#Popup11').on('show.bs.modal', function (event) {
        showPopup11();
        document.getElementById('Popup10').style.filter = 'blur(5px)';
        $("#Div11Act").hide();
        $("#Div11Close").hide();
        $("#Div11ActHr").hide();
        $("#Div11CloseHr").hide();
        var relatedTarget = $(event.relatedTarget);
        var id = relatedTarget.data("id");
        var mcid = relatedTarget.data("mcid");
        var mcname = relatedTarget.data("mcname");
        var shopname = relatedTarget.data("shopname");
        var reqddur = relatedTarget.data("reqddur");
        var reqddate = relatedTarget.data("reqddate");
        var actstartdate = relatedTarget.data("actstartdate");
        var actdur = relatedTarget.data("actdur");
        var actenddate = relatedTarget.data("actenddate");
        var partno = relatedTarget.data("partno");
        var wonum = relatedTarget.data("wonum");
        var rwkqnty = relatedTarget.data("rwkqnty");
        var rout = relatedTarget.data("rout");
        var closecom = relatedTarget.data("closecom");
        var pov = relatedTarget.data("pov");
        var nclogid = relatedTarget.data("nclogid");
        $("#P11ActDur").val(actdur).prop("readonly", true);

        $("#P11PartNo").text(partno);
        $("#P11Rout").text(rout);
        $("#P11Wo").text(wonum);
        $("#P11RwkQnty").text(rwkqnty);
        $("#P11RwkPlanId").val(id);
        $("#NlogIdP11").val(nclogid);
        $("#P11MachinceId").val(mcid);
        $("#P11MachinceSel2").val(mcname);
        $("#P11MachinceSel1").val(shopname);
        if (reqddate === "2001-01-01T00:00:00" || reqddate === "0001-01-01T00:00:00") {
            actstartdate = null;
            reqddate = null;
        }
        if (reqddate) {
            var parts = reqddate.split("T");
            var datePart = parts[0];                // "2025-06-09"
            var timePart = parts[1].substring(0, 5); // "12:00" (first 5 chars of "12:00:00")

            $("#P11ReqDt").val(datePart);
            $("#P11RqTime").val(timePart);
        }
        $("#P11ReqDur").val(reqddur);
        if (closecom === null || !closecom) {
            $("#Div11Close").hide();
            $("#Div11CloseHr").hide()
        } else {
            $("#Div11Close").show();
            $("#Div11CloseHr").show();
            $("#P11CloseCom").val(closecom);
            $("#P11ActDur").val(actdur).prop("readonly", true);
            if (actenddate) {
                var eparts = actenddate.split("T");
                var edatePart = eparts[0];                // "2025-06-09"
                var etimePart = eparts[1].substring(0, 5); // "12:00" (first 5 chars of "12:00:00")

                $("#P11ActEndDate1").val(edatePart);
                $("#P11ActEndTime1").val(etimePart);
            }
        }
        if (!actstartdate) {
            $("#P11MachinceSel2").val(mcname).prop("readonly", true);
            $("#P11MachinceSel1").val(shopname).prop("readonly", true);
            let now = new Date();
            var datePart = now.toISOString().split("T")[0];
            var timePart = now.toTimeString().substring(0, 5);
            $("#P11ReqDt").val(datePart).prop("readonly", false);
            $("#P11RqTime").val(timePart).prop("readonly", false);
            $("#P11ReqDur").val('').prop("readonly", false);
            $("#P11Save1").prop("disabled", false);
            $("#P11Select").prop("disabled", false);

        } else if (actstartdate === "0001-01-01T00:00:00") {
            $("#Div11Act").show();
            $("#Div11ActHr").show();

            $("#P11MachinceSel2").val(mcname).prop("readonly", true);
            $("#P11MachinceSel1").val(shopname).prop("readonly", true);
            let now = new Date();
            var datePart = now.toISOString().split("T")[0];        // today's date
            var timePart = now.toTimeString().substring(0, 5);      // current time

            $("#P11ReqDt").val(datePart).prop("readonly", true);
            $("#P11RqTime").val(timePart).prop("readonly", true);
            $("#P11ReqDur").prop("readonly", true);   // Assuming duration = timePart?
            $("#P11Select").prop("disabled", true);
            $("#P11Save1").prop("disabled", true);

            $("#P11ActDate1").val(datePart).prop("readonly", false);
            $("#P11ActTime1").val(timePart).prop("readonly", false);
            $("#P11Save2").prop("disabled", false);
            if (reqddate) {
                var parts = reqddate.split("T");
                var rdatePart = parts[0];                // "2025-06-09"
                var rtimePart = parts[1].substring(0, 5); // "12:00" (first 5 chars of "12:00:00")

                $("#P11ReqDt").val(rdatePart);
                $("#P11RqTime").val(rtimePart);
            }
        } else {
            // actstartdate has a real value – use it to prefill fields
            $("#Div11Act").show();
            $("#Div11ActHr").show();
            $("#Div11Close").show();
            $("#Div11CloseHr").show();
            var parts = actstartdate.split("T");
            var datePart = parts[0];                // e.g., "2025-06-09"
            var timePart = parts[1].substring(0, 5); // e.g., "12:00"

            $("#P11MachinceSel2").val(mcname).prop("readonly", true);
            $("#P11MachinceSel1").val(shopname).prop("readonly", true);
            if (reqddate) {
                var parts = reqddate.split("T");
                var rdatePart = parts[0];                // "2025-06-09"
                var rtimePart = parts[1].substring(0, 5); // "12:00" (first 5 chars of "12:00:00")

                $("#P11ReqDt").val(rdatePart).prop("readonly", true);
                $("#P11RqTime").val(rtimePart).prop("readonly", true);
            }
            $("#P11ReqDur").prop("readonly", true); // if duration is same as timePart?
            $("#P11Select").prop("disabled", true);
            $("#P11Save1").prop("disabled", true);
            $("#P11Save2").prop("disabled", true);

            $("#P11ActDate1").val(datePart).prop("readonly", true);
            $("#P11ActTime1").val(timePart).prop("readonly", true);
        }
        if (pov === "view") {
            // Make all input fields readonly or disabled
            $('#Popup11')
                .find(':input')
                .not('.btn-close, #PopupNC10Btn')
                .prop('readonly', true)
                .prop('disabled', true);

            // Also disable select fields but still exclude the close button
            $('#Popup11 select:not(.btn-close)').prop('disabled', true);


            // Hide all Save buttons
            $("#P11Save1").hide();
            $("#P11Save2").hide();
            $("#P11Select").hide();
        } else {
            // In non-view mode, ensure Save buttons are visible (if needed)
            $('#Popup11')
                .find(':input')
                .not('.btn-close, #PopupNC10Btn')
                .prop('readonly', false)
                .prop('disabled', false);
            $('#Popup11 select:not(.btn-close)').prop('disabled', false);
            $("#P11Save1").show();
            $("#P11Save2").show();
            $("#P11Select").show();
        }

        //loadMachinceType();
    });
    $("#P11Save1").on('click', function (event) {
        var P81NonPlandId = parseInt($("#P11RwkPlanId").val());
        var P11MachinceId = parseInt($("#P11MachinceId").val());
        var P81ReqStartDate = $("#P11ReqDt").val();
        var P81ReqStartTime = $("#P11RqTime").val();
        var P81ReqDur = $("#P11ReqDur").val();
        if (isNaN(P11MachinceId) || P11MachinceId === 0) {
            var newNamevalidate = document.getElementById('P11MachinceSel1');
            newNamevalidate.style.border = '2px solid red';
            var newNamevalidate = document.getElementById('P11MachinceSel2');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11MachinceSel1');
            newNamevalidate.style.border = '';
            var newNamevalidate = document.getElementById('P11MachinceSel2');
            newNamevalidate.style.border = '';
        }
        if (P81ReqStartDate.length === 0) {
            var newNamevalidate = document.getElementById('P11ReqDt');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11ReqDt');
            newNamevalidate.style.border = '';
        }
        if (P81ReqStartTime.length === 0) {
            var newNamevalidate = document.getElementById('P11RqTime');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11RqTime');
            newNamevalidate.style.border = '';
        }
        if (P81ReqDur.length === 0) {
            var newNamevalidate = document.getElementById('P11ReqDur');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            const durParts = P81ReqDur.split(":");
            let durValid = false;

            if (durParts.length === 2) {
                const hours = parseInt(durParts[0], 10);
                const minutes = parseInt(durParts[1], 10);

                // Check if valid numbers and not both zero
                if (!isNaN(hours) && !isNaN(minutes) && (hours > 0 || minutes > 0)) {
                    durValid = true;
                }
            }

            if (!durValid) {
                var durInput = document.getElementById('P11ReqDur');
                durInput.style.border = '2px solid red';
                alert("Please enter a valid Required Duration (not 00:00)");
                return false;
            } else {
                document.getElementById('P11ReqDur').style.border = '';
            }

            var newNamevalidate = document.getElementById('P11ReqDur');
            newNamevalidate.style.border = '';
        }
        var combinedDateTimeStr = P81ReqStartDate + "T" + P81ReqStartTime;
        var plannedDateTime = new Date(combinedDateTimeStr);
        var now = new Date();
        if (plannedDateTime <= now) {
            alert("Required Start Date / Time  must be greater than the Today's Date / Time.");
            return;
        }
        if (isNaN(P81NonPlandId)) {
            P81NonPlandId = 0;
        }
        var formdata = {
            rwk_ListId: P81NonPlandId,
            mc_Id: P11MachinceId,
            requiredStartTime: combinedDateTimeStr,
            plan_Duration: P81ReqDur
        };
        api.post("/WorkOrder/PostRwk_List", formdata).then((data) => {
            alert("ReWork Saved");
            isP11Modified = false;
            $("#Popup11").modal("hide");
            loadReworkList();
        }).catch((error) => {
            console.log(error);
        });

    });
    $("#P11Save2").on('click', function (event) {
        var P81NonPlandId = parseInt($("#P11RwkPlanId").val());
        var P81MachinceId = parseInt($("#P11MachinceId").val());
        var P81ReqStartDate = $("#P11ReqDt").val();
        var P81ReqStartTime = $("#P11RqTime").val();
        var P81ReqDur = $("#P11ReqDur").val();
        var P81ActDate1 = $("#P11ActDate1").val();
        var P81ActTime1 = $("#P11ActTime1").val();
        if (isNaN(P81MachinceId) || P81MachinceId === 0) {
            var newNamevalidate = document.getElementById('P11MachinceSel1');
            newNamevalidate.style.border = '2px solid red';
            var newNamevalidate = document.getElementById('P11MachinceSel2');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11MachinceSel1');
            newNamevalidate.style.border = '';
            var newNamevalidate = document.getElementById('P11MachinceSel2');
            newNamevalidate.style.border = '';
        }
        if (P81ReqStartDate.length === 0) {
            var newNamevalidate = document.getElementById('P11ReqDt');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11ReqDt');
            newNamevalidate.style.border = '';
        }
        if (P81ReqStartTime.length === 0) {
            var newNamevalidate = document.getElementById('P11RqTime');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11RqTime');
            newNamevalidate.style.border = '';
        }
        if (P81ReqDur.length === 0) {
            var newNamevalidate = document.getElementById('P11ReqDur');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11ReqDur');
            newNamevalidate.style.border = '';
        }
        if (P81ActDate1.length === 0) {
            var newNamevalidate = document.getElementById('P11ActDate1');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11ActDate1');
            newNamevalidate.style.border = '';
        }
        if (P81ActTime1.length === 0) {
            var newNamevalidate = document.getElementById('P11ActTime1');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11ActTime1');
            newNamevalidate.style.border = '';
        }
        var combinedDateTimeStr = P81ReqStartDate + "T" + P81ReqStartTime;
        var actcombinedDateTimeStr = P81ActDate1 + "T" + P81ActTime1;
        var plannedDateTime = new Date(combinedDateTimeStr);
        var actualDateTime = new Date(actcombinedDateTimeStr);

        if (actualDateTime <= plannedDateTime) {
            alert("Actual Start Date / Time should be greater than Required Start Date / Time .");
            return false;
        }
        if (isNaN(P81NonPlandId)) {
            P81NonPlandId = 0;
        }
        var formdata = {
            rwk_ListId: P81NonPlandId,
            mc_Id: P81MachinceId,
            requiredStartTime: combinedDateTimeStr,
            plan_Duration: P81ReqDur,
            actual_Start_Time: actcombinedDateTimeStr
        };
        api.post("/WorkOrder/PostRwk_List", formdata).then((data) => {
            alert("Rework Saved");
            isP11Modified = false;
            $("#Popup11").modal("hide");
            loadReworkList();
        }).catch((error) => {
            console.log(error);
        });

    });
    $("#P11Save3").on('click', function (event) {
        var P81NonPlandId = parseInt($("#P11RwkPlanId").val());
        var P81MachinceId = parseInt($("#P11MachinceId").val());
        var P81ReqStartDate = $("#P11ReqDt").val();
        var P81ReqStartTime = $("#P11RqTime").val();
        var P81ReqDur = $("#P11ReqDur").val();
        var P81ActDate1 = $("#P11ActDate1").val();
        var P81ActTime1 = $("#P11ActTime1").val();
        var P81CloseCom1 = $("#P11CloseCom").val();
        var P81ActEndDate1 = $("#P11ActEndDate1").val();
        var P81ActEndTime1 = $("#P11ActEndTime1").val();
        var P81ActDur = $("#P11ActDur").val();
        if (isNaN(P81MachinceId) || P81MachinceId === 0) {
            var newNamevalidate = document.getElementById('P11MachinceSel1');
            newNamevalidate.style.border = '2px solid red';
            var newNamevalidate = document.getElementById('P11MachinceSel2');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11MachinceSel1');
            newNamevalidate.style.border = '';
            var newNamevalidate = document.getElementById('P11MachinceSel2');
            newNamevalidate.style.border = '';
        }
        if (P81ReqStartDate.length === 0) {
            var newNamevalidate = document.getElementById('P11ReqDt');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11ReqDt');
            newNamevalidate.style.border = '';
        }
        if (P81ReqStartTime.length === 0) {
            var newNamevalidate = document.getElementById('P11RqTime');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11RqTime');
            newNamevalidate.style.border = '';
        }
        if (P81ReqDur.length === 0) {
            var newNamevalidate = document.getElementById('P11ReqDur');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11ReqDur');
            newNamevalidate.style.border = '';
        }
        if (P81ActDate1.length === 0) {
            var newNamevalidate = document.getElementById('P11ActDate1');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11ActDate1');
            newNamevalidate.style.border = '';
        }
        if (P81ActTime1.length === 0) {
            var newNamevalidate = document.getElementById('P11ActTime1');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11ActTime1');
            newNamevalidate.style.border = '';
        }
        if (P81CloseCom1.length === 0) {
            var newNamevalidate = document.getElementById('P11CloseCom');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11CloseCom');
            newNamevalidate.style.border = '';
        }
        if (P81ActEndDate1.length === 0) {
            var newNamevalidate = document.getElementById('P11ActEndDate1');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11ActEndDate1');
            newNamevalidate.style.border = '';
        }
        if (P81ActEndTime1.length === 0) {
            var newNamevalidate = document.getElementById('P11ActEndTime1');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11ActEndTime1');
            newNamevalidate.style.border = '';
        }
        if (P81ActDur.length === 0) {
            var newNamevalidate = document.getElementById('P11ActDur');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P11ActDur');
            newNamevalidate.style.border = '';
        }
        var combinedDateTimeStr = P81ReqStartDate + "T" + P81ReqStartTime;
        var actcombinedDateTimeStr = P81ActDate1 + "T" + P81ActTime1;
        var actendcombinedDateTimeStr = P81ActEndDate1 + "T" + P81ActEndTime1;
        if (isNaN(P81NonPlandId)) {
            P81NonPlandId = 0;
        }
        var formdata = {
            rwk_ListId: P81NonPlandId,
            mc_Id: P81MachinceId,
            requiredStartTime: combinedDateTimeStr,
            plan_Duration: P81ReqDur,
            actual_Start_Time: actcombinedDateTimeStr,
            actual_end_Time: actendcombinedDateTimeStr,
            closure_Comment: P81CloseCom1,
            actual_Duration: P81ActDur
        };
        api.post("/WorkOrder/PostRwk_List", formdata).then((data) => {
            alert("Rework Saved");
            isP11Modified = false;
            loadReworkList();
            $("#Popup11").modal("hide");
        }).catch((error) => {
            console.log(error);
        });

    });
    $("#CancelBtn").on('click', function (event) {
        let confirmval = confirm("Are your sure you want to Cancel Simulation ?", "Yes", "No");
        if (confirmval) {
            $("#preloader").show();
            document.getElementById('preloader').style.display = 'block';
            document.getElementById('status').style.display = 'block';
            api.get("/workOrder/ClearTemp").then((data) => {
                loadSimulationWos();
            }).catch((error) => {

            });
        }
    });
    $('#Popup26').on('hide.bs.modal', function (event) {
        if (originalRoutingId !== currentRoutingId && closeP26 === 0) {
            event.preventDefault();
            $("#openfrom").val("P26");
            $("#ErrorMessage1").modal("show");
        }
    });
    $('#Popup26').on('show.bs.modal', function (event) {
        var relatedTarget = $(event.relatedTarget);
        closeP26 = 0;
        var partid = relatedTarget.data("partid");
        var partno = relatedTarget.data("partno");
        var partdesc = relatedTarget.data("partdesc");
        var ppid = relatedTarget.data("ppid");
        var calwoqty = relatedTarget.data("calwoqty");
        var routingid = relatedTarget.data("routingid");
        currentRoutingId = routingid;
        $("#P26PartNo").text(partno + " / " + partdesc);
        $("#P26proQnty").text(calwoqty);
        $("#P26Woid").val(ppid);
        loadRouting(partid, parseInt(calwoqty), routingid);
    });
    $("#P26Save").on('click', function (event) {
        var selectedCheckboxes = $("#P26Grid .P26GridChk:checked");

        if (selectedCheckboxes.length !== 1) {
            alert("Please select exactly one routing option.");
            return;
        }

        var pwoid = parseInt($("#P26Woid").val());

        // Get the selected routingId from the same row as the checked checkbox
        var selectedRow = selectedCheckboxes.closest("tr");
        var routingId = selectedRow.find("[data-routingid]").data("routingid");
        originalRoutingId = parseInt(routingId);
        currentRoutingId = parseInt(routingId);
        // Call API
        api.get("/workOrder/UpdateProdWo?pwoid=" + pwoid + "&routingId=" + routingId).then((data) => {
            loadSimulationWos();
            $("#Popup26").modal("hide");
        }).catch((error) => {
            console.error("Update failed", error);
        });
    });
    $('#Popup27').on('show.bs.modal', function (event) {
        loadMoveMatl();
    });
    $('#Popup27').on('hidden.bs.modal', function (event) {
    });
    $('#Popup28').on('show.bs.modal', function (event) {
        $("#preloaderblurred").show();
        loadMcWaitSetup();
        $("#preloaderblurred").hide();
    });
    $('#Popup28').on('hidden.bs.modal', function (event) {
    });
    $('#Popup3').on('hidden.bs.modal', function (event) {
        document.getElementById('Popup26').style.filter = 'none';
    });
    $('#Popup3').on('show.bs.modal', function (event) {
        var relatedTarget = $(event.relatedTarget);
        document.getElementById('Popup26').style.filter = 'blur(5px)';
        var routingid = relatedTarget.data("routingid");
        var routingname = relatedTarget.data("routingname");
        $("#P3PartNo").text($("#P26PartNo").text());
        $("#P3proQnty").text($("#P26proQnty").text());
        $("#P3Routing").text(routingname);
        loadRoutingStep(routingid, parseInt($("#P26proQnty").text()));
    });
    $(document).on('change', '.P26GridChk', function () {
        if (this.checked) {
            $('.P26GridChk').not(this).prop('checked', false);
            currentRoutingId = $(this).data('routingid');
        }
    });
    $('#Popup1').on('show.bs.modal', function (event) {
       // loadWoWaitlist(filterKey);
        loadWoWaitlist(window.P1SelectedCountFilter);
    });
    $('#Popup13').on('show.bs.modal', function (event) {
        //loadMcShopP13();
        //loadMachinceType();
        loadMachinceTypenotavailable();
        loadMachinceList();
        loadNotAvlMcTimeslot();
    });
    //$('#Popup14').on('hidden.bs.modal', function (event) {
    //    document.getElementById('Popup13').style.filter = 'none';
    //    var P14Reason = document.getElementById('P14Reason');
    //    P14Reason.style.border = '';
    //    var P14ShopId = document.getElementById('P14ShopId');
    //    P14ShopId.style.border = '';
    //    var P14StartDate = document.getElementById('P14StartDate');
    //    P14StartDate.style.border = '';
    //    var P14StartTime = document.getElementById('P14StartTime');
    //    P14StartTime.style.border = '';
    //    var P14EndDate = document.getElementById('P14EndDate');
    //    P14EndDate.style.border = '';
    //    var P14EndTime = document.getElementById('P14EndTime');
    //    P14EndTime.style.border = '';
    //    var P14McId = document.getElementById('P14McId');
    //    P14McId.style.border = '';
    //});
    //$('#Popup14').on('show.bs.modal', function (event) {
    //    document.getElementById('Popup13').style.filter = 'blur(5px)';
    //    var relatedTarget = $(event.relatedTarget);
    //    var id = relatedTarget.data("id");
    //    var mcid = relatedTarget.data("mcid");
    //    var shopid = relatedTarget.data("shopid");
    //    var nonreasid = relatedTarget.data("nonreasid");
    //    var starttime = relatedTarget.data("starttime");
    //    var endtime = relatedTarget.data("endtime");
    //    if (starttime) {
    //        // Convert to JS Date object
    //        var parts = starttime.split(" ");
    //        var dateParts = parts[0].split("-"); // [dd, mm, yyyy]
    //        var timePart = parts[1] + " " + parts[2]; // "07:00 PM"

    //        var jsDate = new Date(`${dateParts[2]}-${dateParts[1]}-${dateParts[0]} ${timePart}`);

    //        // Format for input fields
    //        var dateValue = jsDate.toISOString().split("T")[0]; // yyyy-mm-dd
    //        var timeValue = jsDate.toTimeString().substring(0, 5); // hh:mm in 24hr

    //        // Set values to input fields
    //        $("#P14StartDate").val(dateValue);
    //        $("#P14StartTime").val(timeValue);
    //    }
    //    if (endtime) {
    //        // Convert to JS Date object
    //        var partse = endtime.split(" ");
    //        var datePartse = partse[0].split("-"); // [dd, mm, yyyy]
    //        var timeParte = partse[1] + " " + parts[2]; // "07:00 PM"

    //        var jsDatee = new Date(`${datePartse[2]}-${datePartse[1]}-${datePartse[0]} ${timeParte}`);

    //        // Format for input fields
    //        var dateValuee = jsDatee.toISOString().split("T")[0]; // yyyy-mm-dd
    //        var timeValuee = jsDatee.toTimeString().substring(0, 5); // hh:mm in 24hr

    //        // Set values to input fields
    //        $("#P14EndDate").val(dateValuee);
    //        $("#P14EndTime").val(timeValuee);
    //    } if (id > 0) {
    //        $("#P14McTmId").val(id);
    //        $("#P14ShopId").val(shopid);
    //        api.get("/machine/GetMachines").then((data) => {
    //            const filteredMachines = data.filter(m => m.shopId == shopid);

    //            const $mcDropdown = $("#P14McId");
    //            $mcDropdown.html(""); // clear first
    //            $mcDropdown.append('<option value="0">--Select Shop--</option>');

    //            filteredMachines.forEach(m => {
    //                $mcDropdown.append(`<option value="${m.machineId}">${m.name}</option>`);
    //            });

    //            // Now set the mcid value after options are populated
    //            $mcDropdown.val(mcid);
    //        });
    //        $("#P14Reason").val(nonreasid);
    //    } else {
    //        $("#P14McTmId").val('');
    //        $("#P14ShopId").val(0);
    //        $("#P14McId").val(0);
    //        $("#P14Reason").val(0);
    //        $("#P14StartDate").val('');
    //        $("#P14StartTime").val('');
    //        $("#P14EndDate").val('');
    //        $("#P14EndTime").val('');
    //    }
    //});
    
$('#Popup14').on('hide.bs.modal', function (event) {
    document.getElementById('Popup13').style.filter = 'none';

    var P14MachinceSel2 = document.getElementById('P14MachinceSel2');
    P14MachinceSel2.style.border = '';

    var P14MachinceSel1 = document.getElementById('P14MachinceSel1');
    P14MachinceSel1.style.border = '';

    var P14WorkDesc = document.getElementById('P14WorkDesc');
    P14WorkDesc.style.border = '';

    var P14NonPlanType = document.getElementById('P14NonPlanType');
    P14NonPlanType.style.border = '';

    var P14ReqStartDate = document.getElementById('P14ReqStartDate');
    P14ReqStartDate.style.border = '';

    var P14ReqStartTime = document.getElementById('P14ReqStartTime');
    P14ReqStartTime.style.border = '';

    var P14ReqDur = document.getElementById('P14ReqDur');
    P14ReqDur.style.border = '';

    var P14ActDate1 = document.getElementById('P14ActDate1');
    P14ActDate1.style.border = '';

    var P14ActTime1 = document.getElementById('P14ActTime1');
    P14ActTime1.style.border = '';

    var P14CloseCom1 = document.getElementById('P14CloseCom1');
    P14CloseCom1.style.border = '';

    var P14ActEndDate1 = document.getElementById('P14ActEndDate1');
    P14ActEndDate1.style.border = '';

    var P14ActEndTime1 = document.getElementById('P14ActEndTime1');
    P14ActEndTime1.style.border = '';

    var P14ActDur = document.getElementById('P14ActDur');
    P14ActDur.style.border = '';

    if (isP14Modified) {
        event.preventDefault();
        $("#openfrom").val("P14");
        $("#ErrorMessage1").modal("show");
    }
});

$('#Popup14').on('show.bs.modal', function (event) {
    document.getElementById('Popup13').style.filter = 'blur(5px)';

    $("#Div12Act").hide();
    $("#Div13Close").hide();
    $("#Div12Acthr").hide();
    $("#Div13Closehr").hide();

    var relatedTarget = $(event.relatedTarget);
    var id = relatedTarget.data("id");
    var mcid = relatedTarget.data("mcid");
    var mcname = relatedTarget.data("mcname");
    var shopname = relatedTarget.data("shopname");
    var nontype = relatedTarget.data("nontype");
    var reqddur = relatedTarget.data("reqddur");
    var reqddate = relatedTarget.data("reqddate");
    var workdesc = relatedTarget.data("workdesc");
    var actstartdate = relatedTarget.data("actstartdate");
    var actdur = relatedTarget.data("actdur");
    var actenddate = relatedTarget.data("actenddate");
    var closecom = relatedTarget.data("closecom");

    $("#P14ActDur").val(actdur).prop("readonly", true);

    $("#P14NonPlandId").val(id);
    $("#P14MachinceId").val(mcid);
    $("#P14MachinceSel2").val(mcname);
    $("#P14MachinceSel1").val(shopname);
    $("#P14WorkDesc").val(workdesc);
    $("#P14NonPlanType").val(nontype);

    if (reqddate) {
        var parts = reqddate.split("T");
        var datePart = parts[0];
        var timePart = parts[1].substring(0, 5);

        $("#P14ReqStartDate").val(datePart);
        $("#P14ReqStartTime").val(timePart);
    }

    $("#P14ReqDur").val(reqddur);

    if (closecom === null || !closecom) {
        $("#Div13Close").hide();
        $("#Div13Closehr").hide();
    } else {
        $("#Div13Close").hide();
        $("#Div13Closehr").hide();

        $("#P14CloseCom1").val(closecom);
        $("#P14ActDur").val(actdur).prop("readonly", true);

        if (actenddate) {
            var eparts = actenddate.split("T");
            var edatePart = eparts[0];
            var etimePart = eparts[1].substring(0, 5);

            $("#P14ActEndDate1").val(edatePart);
            $("#P14ActEndTime1").val(etimePart);
        }
    }

    if (!actstartdate) {
        $("#P14MachinceSel2").val(mcname).prop("readonly", true);
        $("#P14MachinceSel1").val(shopname).prop("readonly", true);
        $("#P14WorkDesc").val(workdesc).prop("readonly", false);
        $("#P14NonPlanType").val(0).prop("readonly", false);
        $("#P14NonPlanType")
            .css("pointer-events", "")
            .css("background-color", "");

        let now = new Date();
        var datePart = now.toISOString().split("T")[0];
        var timePart = now.toTimeString().substring(0, 5);

        $("#P14ReqStartDate").val(datePart).prop("readonly", false);
        $("#P14ReqStartTime").val(timePart).prop("readonly", false);
        $("#P14ReqDur").val('').prop("readonly", false);

        $("#P14Save1").prop("disabled", false);
        $("#P14Select").prop("disabled", false);

    } else if (actstartdate === "0001-01-01T00:00:00") {
        $("#Div12Act").hide();
        $("#Div12Acthr").hide();

        $("#P14MachinceSel2").val(mcname).prop("readonly", true);
        $("#P14MachinceSel1").val(shopname).prop("readonly", true);
        $("#P14WorkDesc").val(workdesc).prop("readonly", true);
        $("#P14NonPlanType").val(nontype).prop("readonly", true);

        $("#P14NonPlanType")
            .css("pointer-events", "none")
            .css("background-color", "#e9ecef");

        let now = new Date();
        var datePart = now.toISOString().split("T")[0];
        var timePart = now.toTimeString().substring(0, 5);

        $("#P14ReqStartDate").val(datePart).prop("readonly", true);
        $("#P14ReqStartTime").val(timePart).prop("readonly", true);
        $("#P14ReqDur").prop("readonly", true);

        $("#P14Select").prop("disabled", true);
        $("#P14Save1").prop("disabled", true);

        $("#P14ActDate1").val(datePart).prop("readonly", false);
        $("#P14ActTime1").val(timePart).prop("readonly", false);

        $("#P14Save2").prop("disabled", false);

        if (reqddate) {
            var parts = reqddate.split("T");
            var rdatePart = parts[0];
            var rtimePart = parts[1].substring(0, 5);

            $("#P14ReqStartDate").val(rdatePart);
            $("#P14ReqStartTime").val(rtimePart);
        }

    } else {
        // actstartdate has a real value – use it to prefill fields
        $("#Div12Act").hide();
        $("#Div12Acthr").hide();
        $("#Div13Close").hide();
        $("#Div13Closehr").hide();

        var parts = actstartdate.split("T");
        var datePart = parts[0];
        var timePart = parts[1].substring(0, 5);

        $("#P14MachinceSel2").val(mcname).prop("readonly", true);
        $("#P14MachinceSel1").val(shopname).prop("readonly", true);
        $("#P14WorkDesc").val(workdesc).prop("readonly", true);
        $("#P14NonPlanType").val(nontype).prop("readonly", true);

        $("#P14NonPlanType")
            .css("pointer-events", "none")
            .css("background-color", "#e9ecef");

        if (reqddate) {
            var parts = reqddate.split("T");
            var rdatePart = parts[0];
            var rtimePart = parts[1].substring(0, 5);

            $("#P14ReqStartDate").val(rdatePart).prop("readonly", true);
            $("#P14ReqStartTime").val(rtimePart).prop("readonly", true);
        }

        $("#P14ReqDur").prop("readonly", true);
        $("#P14Select").prop("disabled", true);
        $("#P14Save1").prop("disabled", true);
        $("#P14Save2").prop("disabled", true);

        $("#P14ActDate1").val(datePart).prop("readonly", true);
        $("#P14ActTime1").val(timePart).prop("readonly", true);
    }

    //loadMachinceType();
});

$("#P14Save1").secureClick(function (event) {
    var P14NonPlandId = parseInt($("#P14NonPlandId").val());
    var P14MachinceId = parseInt($("#P14MachinceId").val());
    var P14NonPlanType = parseInt($("#P14NonPlanType").val());
    var P14WorkDesc = $("#P14WorkDesc").val();
    var P14ReqStartDate = $("#P14ReqStartDate").val();
    var P14ReqStartTime = $("#P14ReqStartTime").val();
    var P14ReqDur = $("#P14ReqDur").val();

    if (isNaN(P14MachinceId) || P14MachinceId === 0) {
        var newNamevalidate = document.getElementById('P14MachinceSel1');
        newNamevalidate.style.border = '2px solid red';

        var newNamevalidate = document.getElementById('P14MachinceSel2');
        newNamevalidate.style.border = '2px solid red';

        return false;
    } else {
        var newNamevalidate = document.getElementById('P14MachinceSel1');
        newNamevalidate.style.border = '';

        var newNamevalidate = document.getElementById('P14MachinceSel2');
        newNamevalidate.style.border = '';
    }

    if (P14WorkDesc.length === 0) {
        var newNamevalidate = document.getElementById('P14WorkDesc');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14WorkDesc');
        newNamevalidate.style.border = '';
    }

    if (isNaN(P14NonPlanType) || P14NonPlanType === 0) {
        var newNamevalidate = document.getElementById('P14NonPlanType');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14NonPlanType');
        newNamevalidate.style.border = '';
    }

    if (P14ReqStartDate.length === 0) {
        var newNamevalidate = document.getElementById('P14ReqStartDate');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14ReqStartDate');
        newNamevalidate.style.border = '';
    }

    if (P14ReqStartTime.length === 0) {
        var newNamevalidate = document.getElementById('P14ReqStartTime');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14ReqStartTime');
        newNamevalidate.style.border = '';
    }

    if (P14ReqDur.length === 0) {
        var newNamevalidate = document.getElementById('P14ReqDur');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        const durParts = P14ReqDur.split(":");
        let durValid = false;

        if (durParts.length === 2) {
            const hours = parseInt(durParts[0], 10);
            const minutes = parseInt(durParts[1], 10);

            // Check if valid numbers and not both zero
            if (!isNaN(hours) && !isNaN(minutes) && (hours > 0 || minutes > 0)) {
                durValid = true;
            }
        }

        if (!durValid) {
            var durInput = document.getElementById('P14ReqDur');
            durInput.style.border = '2px solid red';
            alert("Please enter a valid Required Duration (not 00:00)");
            return false;
        } else {
            document.getElementById('P14ReqDur').style.border = '';
        }

        var newNamevalidate = document.getElementById('P14ReqDur');
        newNamevalidate.style.border = '';
    }

    var combinedDateTimeStr = P14ReqStartDate + "T" + P14ReqStartTime;
    var plannedDateTime = new Date(combinedDateTimeStr);
    var now = new Date();

    if (plannedDateTime <= now) {
        alert("Required Start Date / Time  must be greater than the Today's Date / Time.");
        return;
    }

    if (isNaN(P14NonPlandId)) {
        P14NonPlandId = 0;
    }

    var formdata = {
        non_Plan_Wk_ListId: P14NonPlandId,
        mc_Id: P14MachinceId,
        non_Plan_Wk_Type: P14NonPlanType,
        plan_start_time: combinedDateTimeStr,
        plan_Duration: P14ReqDur,
        work_Description: P14WorkDesc
    };

    return api.post("/WorkOrder/PostNon_Plan_Wk_ListFirsttime", formdata).then((data) => {
        alert("Machine Not available is Saved");
        isP14Modified = false;
        $("#Popup14").modal("hide");
        loadNotAvlMcTimeslot();
    }).catch((error) => {
        console.log(error);
    });
});


$("#P14Save2").on('click', function (event) {
    var P14NonPlandId = parseInt($("#P14NonPlandId").val());
    var P14MachinceId = parseInt($("#P14MachinceId").val());
    var P14NonPlanType = parseInt($("#P14NonPlanType").val());
    var P14WorkDesc = $("#P14WorkDesc").val();
    var P14ReqStartDate = $("#P14ReqStartDate").val();
    var P14ReqStartTime = $("#P14ReqStartTime").val();
    var P14ReqDur = $("#P14ReqDur").val();
    var P14ActDate1 = $("#P14ActDate1").val();
    var P14ActTime1 = $("#P14ActTime1").val();

    if (isNaN(P14MachinceId) || P14MachinceId === 0) {
        var newNamevalidate = document.getElementById('P14MachinceSel1');
        newNamevalidate.style.border = '2px solid red';

        var newNamevalidate = document.getElementById('P14MachinceSel2');
        newNamevalidate.style.border = '2px solid red';

        return false;
    } else {
        var newNamevalidate = document.getElementById('P14MachinceSel1');
        newNamevalidate.style.border = '';

        var newNamevalidate = document.getElementById('P14MachinceSel2');
        newNamevalidate.style.border = '';
    }

    if (P14WorkDesc.length === 0) {
        var newNamevalidate = document.getElementById('P14WorkDesc');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14WorkDesc');
        newNamevalidate.style.border = '';
    }

    if (isNaN(P14NonPlanType) || P14NonPlanType === 0) {
        var newNamevalidate = document.getElementById('P14NonPlanType');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14NonPlanType');
        newNamevalidate.style.border = '';
    }

    if (P14ReqStartDate.length === 0) {
        var newNamevalidate = document.getElementById('P14ReqStartDate');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14ReqStartDate');
        newNamevalidate.style.border = '';
    }

    if (P14ReqStartTime.length === 0) {
        var newNamevalidate = document.getElementById('P14ReqStartTime');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14ReqStartTime');
        newNamevalidate.style.border = '';
    }

    if (P14ReqDur.length === 0) {
        var newNamevalidate = document.getElementById('P14ReqDur');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14ReqDur');
        newNamevalidate.style.border = '';
    }

    if (P14ActDate1.length === 0) {
        var newNamevalidate = document.getElementById('P14ActDate1');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14ActDate1');
        newNamevalidate.style.border = '';
    }

    if (P14ActTime1.length === 0) {
        var newNamevalidate = document.getElementById('P14ActTime1');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14ActTime1');
        newNamevalidate.style.border = '';
    }

    var combinedDateTimeStr = P14ReqStartDate + "T" + P14ReqStartTime;
    var actcombinedDateTimeStr = P14ActDate1 + "T" + P14ActTime1;

    var plannedDateTime = new Date(combinedDateTimeStr);
    var actualDateTime = new Date(actcombinedDateTimeStr);

    if (actualDateTime <= plannedDateTime) {
        alert("Actual Start Date / Time should be greater than Required Start Date / Time .");
        return false;
    }

    if (isNaN(P14NonPlandId)) {
        P14NonPlandId = 0;
    }

    var formdata = {
        non_Plan_Wk_ListId: P14NonPlandId,
        mc_Id: P14MachinceId,
        non_Plan_Wk_Type: P14NonPlanType,
        plan_start_time: combinedDateTimeStr,
        plan_Duration: P14ReqDur,
        work_Description: P14WorkDesc,
        actual_Start_Time: actcombinedDateTimeStr
    };

    api.post("/WorkOrder/PostNon_Plan_Wk_List", formdata).then((data) => {
        alert("Machine not Available is  Saved");
        isP14Modified = false;
        $("#Popup14").modal("hide");
        loadNotAvlMcTimeslot();
    }).catch((error) => {
        console.log(error);
    });
});


$("#P14Save3").on('click', function (event) {
    var P14NonPlandId = parseInt($("#P14NonPlandId").val());
    var P14MachinceId = parseInt($("#P14MachinceId").val());
    var P14NonPlanType = parseInt($("#P14NonPlanType").val());
    var P14WorkDesc = $("#P14WorkDesc").val();
    var P14ReqStartDate = $("#P14ReqStartDate").val();
    var P14ReqStartTime = $("#P14ReqStartTime").val();
    var P14ReqDur = $("#P14ReqDur").val();
    var P14ActDate1 = $("#P14ActDate1").val();
    var P14ActTime1 = $("#P14ActTime1").val();
    var P14CloseCom1 = $("#P14CloseCom1").val();
    var P14ActEndDate1 = $("#P14ActEndDate1").val();
    var P14ActEndTime1 = $("#P14ActEndTime1").val();
    var P14ActDur = $("#P14ActDur").val();

    if (isNaN(P14MachinceId) || P14MachinceId === 0) {
        var newNamevalidate = document.getElementById('P14MachinceSel1');
        newNamevalidate.style.border = '2px solid red';

        var newNamevalidate = document.getElementById('P14MachinceSel2');
        newNamevalidate.style.border = '2px solid red';

        return false;
    } else {
        var newNamevalidate = document.getElementById('P14MachinceSel1');
        newNamevalidate.style.border = '';

        var newNamevalidate = document.getElementById('P14MachinceSel2');
        newNamevalidate.style.border = '';
    }

    if (P14WorkDesc.length === 0) {
        var newNamevalidate = document.getElementById('P14WorkDesc');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14WorkDesc');
        newNamevalidate.style.border = '';
    }

    if (isNaN(P14NonPlanType) || P14NonPlanType === 0) {
        var newNamevalidate = document.getElementById('P14NonPlanType');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14NonPlanType');
        newNamevalidate.style.border = '';
    }

    if (P14ReqStartDate.length === 0) {
        var newNamevalidate = document.getElementById('P14ReqStartDate');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14ReqStartDate');
        newNamevalidate.style.border = '';
    }

    if (P14ReqStartTime.length === 0) {
        var newNamevalidate = document.getElementById('P14ReqStartTime');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14ReqStartTime');
        newNamevalidate.style.border = '';
    }

    if (P14ReqDur.length === 0) {
        var newNamevalidate = document.getElementById('P14ReqDur');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14ReqDur');
        newNamevalidate.style.border = '';
    }

    if (P14ActDate1.length === 0) {
        var newNamevalidate = document.getElementById('P14ActDate1');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14ActDate1');
        newNamevalidate.style.border = '';
    }

    if (P14ActTime1.length === 0) {
        var newNamevalidate = document.getElementById('P14ActTime1');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14ActTime1');
        newNamevalidate.style.border = '';
    }

    if (P14CloseCom1.length === 0) {
        var newNamevalidate = document.getElementById('P14CloseCom1');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14CloseCom1');
        newNamevalidate.style.border = '';
    }

    if (P14ActEndDate1.length === 0) {
        var newNamevalidate = document.getElementById('P14ActEndDate1');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14ActEndDate1');
        newNamevalidate.style.border = '';
    }

    if (P14ActEndTime1.length === 0) {
        var newNamevalidate = document.getElementById('P14ActEndTime1');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14ActEndTime1');
        newNamevalidate.style.border = '';
    }

    if (P14ActDur.length === 0) {
        var newNamevalidate = document.getElementById('P14ActDur');
        newNamevalidate.style.border = '2px solid red';
        return false;
    } else {
        var newNamevalidate = document.getElementById('P14ActDur');
        newNamevalidate.style.border = '';
    }

    var combinedDateTimeStr = P14ReqStartDate + "T" + P14ReqStartTime;
    var actcombinedDateTimeStr = P14ActDate1 + "T" + P14ActTime1;
    var actendcombinedDateTimeStr = P14ActEndDate1 + "T" + P14ActEndTime1;

    if (isNaN(P14NonPlandId)) {
        P14NonPlandId = 0;
    }

    var formdata = {
        non_Plan_Wk_ListId: P14NonPlandId,
        mc_Id: P14MachinceId,
        non_Plan_Wk_Type: P14NonPlanType,
        plan_start_time: combinedDateTimeStr,
        plan_Duration: P14ReqDur,
        work_Description: P14WorkDesc,
        actual_Start_Time: actcombinedDateTimeStr,
        actual_end_Time: actendcombinedDateTimeStr,
        closure_Comment: P14CloseCom1,
        actual_Duration: P14ActDur
    };

    api.post("/WorkOrder/PostNon_Plan_Wk_List", formdata).then((data) => {
        alert("Machine not Available is  Saved");
        isP14Modified = false;
        
        loadNotAvlMcTimeslot();
        $("#Popup14").modal("hide");
    }).catch((error) => {
        console.log(error);
    });
});


    

    



    loadCustomer();
    $("#P13SearchShop").on("change", function () {
        var selectedValue = $(this).val();
        if (selectedValue == "0") {
            $("#P13Grid tbody tr").show();
            return;
        }
        var selvallowc = selectedValue.toLowerCase();
        $("#P13Grid tbody tr").filter(function () {
            $(this).toggle($(this.children[0]).text().toLowerCase().indexOf(selvallowc) > -1)
        });
        var $tableBody = $("#P13Grid tbody");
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
    $("#P13SearchMc").on("change", function () {
        var selectedValue = $(this).val();
        if (selectedValue == "0") {
            $("#P13Grid tbody tr").show();
            return;
        }
        var selvallowc = selectedValue.toLowerCase();
        $("#P13Grid tbody tr").filter(function () {
            $(this).toggle($(this.children[1]).text().toLowerCase().indexOf(selvallowc) > -1)
        });
        var $tableBody = $("#P13Grid tbody");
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
    $("#P1SearchCustomer").on("change", function () {
        var selectedValue = $(this).val();
        if (selectedValue == "0") {
            $("#P1Grid tbody tr").show();
            return;
        }
        var selvallowc = selectedValue.toLowerCase();
        $("#P1Grid tbody tr").filter(function () {
            $(this).toggle($(this.children[2]).text().toLowerCase().indexOf(selvallowc) > -1)
        });
        var $tableBody = $("#P1Grid tbody");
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
    $("#P1SearchPartType").on("change", function () {
        var selectedValue = $(this).val();
        if (selectedValue == "0") {
            $("#P1Grid tbody tr").show();
            var $tableBody = $("#P1Grid tbody");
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
            return;
        } else if (selectedValue == "1") {
            $("#P1Grid tbody tr").show();
            var $tableBody = $("#P1Grid tbody");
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
            return;
        } else if (selectedValue == "2") {
            var selval = "Assembly";
            var selvallow = selval.toLowerCase();
            $("#P1Grid tbody tr").filter(function () {
                $(this).toggle($(this.children[5]).text().toLowerCase().indexOf(selvallow) > -1)
            });
            var $tableBody = $("#P1Grid tbody");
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
        } else if (selectedValue == "3") {
            var selvalc = "Child Part";
            var selvallowc = selvalc.toLowerCase();
            $("#P1Grid tbody tr").filter(function () {
                $(this).toggle($(this.children[5]).text().toLowerCase().indexOf(selvallowc) > -1)
            });
            var $tableBody = $("#P1Grid tbody");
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
        }
    });
    $("#P1SearchPartDesc").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#P1Grid tbody tr").filter(function () {
            $(this).toggle($(this.children[4]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#P1Grid tbody");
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
    $("#P1SearchPartNo").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#P1Grid tbody tr").filter(function () {
            $(this).toggle($(this.children[4]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#P1Grid tbody");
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
    $("#P14ShopId").on('change', function (event) {
        var selval = $("#P14ShopId").val();
        var P14McId = $("#P14McId");
        $(P14McId).html("");
        $(P14McId).append('<option value="0">--Select Shop--</option>');
        api.get("/machine/GetMachines").then((data) => {
            const filteredMachines = data.filter(m => m.shopId == selval);
            for (i = 0; i < filteredMachines.length; i++) {
                $(P14McId).append('<option value="' + data[i].machineId + '">' + data[i].name + '</option>');
            }
        }).catch((error) => {
            //console.log(error);
        });
    });
    $("#P14Save").secureClick( async function (event) {
        var P14ShopId = parseInt($("#P14ShopId").val());
        var P14McId = parseInt($("#P14McId").val());
        var P14McTmId = parseInt($("#P14McTmId").val());
        var P14Reason = parseInt($("#P14Reason").val());
        var P14StartDate = $("#P14StartDate").val();
        var P14StartTime = $("#P14StartTime").val();
        var P14EndDate = $("#P14EndDate").val();
        var P14EndTime = $("#P14EndTime").val();
        if (P14ShopId === 0) {
            var newNamevalidate = document.getElementById('P14ShopId');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P14ShopId');
            newNamevalidate.style.border = '';
        }
        if (P14McId === 0) {
            var newNamevalidate = document.getElementById('P14McId');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P14McId');
            newNamevalidate.style.border = '';
        }
        if (P14StartDate.length === 0) {
            var newNamevalidate = document.getElementById('P14StartDate');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P14StartDate');
            newNamevalidate.style.border = '';
        }
        if (P14StartTime.length === 0) {
            var newNamevalidate = document.getElementById('P14StartTime');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P14StartTime');
            newNamevalidate.style.border = '';
        }
        if (P14EndDate.length === 0) {
            var newNamevalidate = document.getElementById('P14EndDate');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P14EndDate');
            newNamevalidate.style.border = '';
        }
        if (P14EndTime.length === 0) {
            var newNamevalidate = document.getElementById('P14EndTime');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P14EndTime');
            newNamevalidate.style.border = '';
        }
        if (P14Reason === 0) {
            var newNamevalidate = document.getElementById('P14Reason');
            newNamevalidate.style.border = '2px solid red';
            return false;
        } else {
            var newNamevalidate = document.getElementById('P14Reason');
            newNamevalidate.style.border = '';
        }
        var combinedDateTimeStr = P14StartDate + "T" + P14StartTime;
        var combinedEndDateTimeStr = P14EndDate + "T" + P14EndTime;
        var plannedDateTime = new Date(combinedDateTimeStr);
        var plannedEndDateTime = new Date(combinedEndDateTimeStr);
        var now = new Date();
        if (plannedDateTime <= now) {
            alert("Start Date must be greater than the Today's Date.");
            return;
        }
        if (plannedEndDateTime <= plannedDateTime) {
            alert("End Date must be greater than the Start Date.");
            return;
        }
        if (isNaN(P14McTmId)) {
            P14McTmId = 0;
        }
        let existingList = [];
        try {
            existingList = await api.get("/WorkOrder/GetNotAvlMcTimeslot");
        } catch (err) {
            console.error("Failed to fetch existing list", err);
        }

        const duplicate = existingList.find(x => {
            // Convert API time "11-06-2025 07:30 PM" to Date object
            let [date, time, meridian] = x.startTime.split(" ");
            let [dd, mm, yyyy] = date.split("-");
            let formattedStr = `${yyyy}-${mm}-${dd} ${time} ${meridian}`;
            let apiStart = new Date(formattedStr);

            [date, time, meridian] = x.endTime.split(" ");
            [dd, mm, yyyy] = date.split("-");
            formattedStr = `${yyyy}-${mm}-${dd} ${time} ${meridian}`;
            let apiEnd = new Date(formattedStr);

            return x.mc_Id === P14McId &&
                apiStart.getTime() === plannedDateTime.getTime() &&
                apiEnd.getTime() === plannedEndDateTime.getTime();
        });

        if (duplicate) {
            alert("This Machine with same Start Date Time and End Date Time already exists.");
            return;
        }
        var formdata = {
            mc_Timeslot_List_Id: P14McTmId,
            mc_Id: P14McId,
            slot_Not_Avl: 'Y',
            GetStartTime: combinedDateTimeStr,
            GetEndTime: combinedEndDateTimeStr,
            not_Avl_reason: P14Reason
        };
        return api.post("/WorkOrder/PostNotAvlMcTimeslot", formdata).then((data) => {
            alert("Machine Non Availability Slot Details Saved");
            $("#Popup14").modal("hide");
            loadNotAvlMcTimeslot();
        }).catch((error) => {
            console.log(error);
        });
    });
    $("#P13SwitchCheck").on('change', function () {
        let isGroupByDate = $(this).is(":checked"); // true if "Group by Date" is selected

        let $tbody = $("#P13Grid tbody");
        let rows = $tbody.find("tr").get();

        if (isGroupByDate) {
            rows.sort(function (a, b) {
                let aStart = $(a).find("td:eq(3)").text().trim(); // "Start Date / Time"
                let bStart = $(b).find("td:eq(3)").text().trim();

                let aDate = parseDateTime(aStart);
                let bDate = parseDateTime(bStart);

                return aDate - bDate;
            });
        } else {
            // Group by Shop then Machine
            rows.sort(function (a, b) {
                let aShop = $(a).find("td:eq(0)").text().trim().toLowerCase();
                let bShop = $(b).find("td:eq(0)").text().trim().toLowerCase();
                if (aShop < bShop) return -1;
                if (aShop > bShop) return 1;

                let aMc = $(a).find("td:eq(1)").text().trim().toLowerCase();
                let bMc = $(b).find("td:eq(1)").text().trim().toLowerCase();
                return aMc.localeCompare(bMc);
            });
        }

        $.each(rows, function (index, row) {
            $tbody.append(row); // Re-append in sorted order
        });
    });
    $("#ReSimulateBtn").hide();
    $('#ReSimulateBtn').secureClick( function () {
        var selectedWOIds = [];

        $('#SimWoGrid tbody tr').each(function () {
            var isChanged = $(this).find('td:eq(15)').text().trim();  // 16th column: "Data Changed"
            var id = $(this).find('td:eq(16)').text().trim();         // 17th column: hidden WO ID

            if (isChanged === 'Y' && id && !isNaN(id)) {
                selectedWOIds.push(parseInt(id));
            }
        });

        if (selectedWOIds.length === 0) {
            alert("No Work Orders found to freeze.");
            return;
        }
        alert('Re-Simulation Has Started');
        isDataSaved = false;
        $('#preloadersim').show();
        return $.ajax({
            type: "POST",
            url: '/WorkOrder/ReSimulateWOAllocation',
            contentType: "application/json; charset=utf-8",
            headers: { 'Content-Type': 'application/json' },
            data: JSON.stringify(selectedWOIds),
            dataType: "json",
            success: function (result) {
                if (result.message == "Re-Simulation completed.") {
                    alert("Re-Simulation completed.");
                } else {
                    alert("Re-Simulation stopped.");
                }
                isDataSaved = true;
                $("#Popup1").modal("hide");
                $('#preloadersim').hide();
                loadSimulationWos();
            }
        });
    });
    $('#FreezeBtn').secureClick( function () {
        //var selectedWOIds = [];

        //$('#SimWoGrid tbody tr').each(function () {
        //    var id = $(this).find('td:eq(16)').text().trim(); // Hidden WO ID column
        //    if (id) {
        //        selectedWOIds.push(parseInt(id));
        //    }
        //});

        //if (selectedWOIds.length === 0) {
        //    alert("No Work Orders found to freeze.");
        //    return;
        //}
        document.getElementById('preloader').style.display = 'block';
        document.getElementById('status').style.display = 'block';
        return $.ajax({
            type: "POST",
            url: '/WorkOrder/FreezeSimulation',
            //contentType: "application/json; charset=utf-8",
            //headers: { 'Content-Type': 'application/json' },
            //data: JSON.stringify(selectedWOIds),
            //dataType: "json",
            success: function (result) {
                alert(result.message);
                document.getElementById('preloader').style.display = 'none';
                document.getElementById('status').style.display = 'none';
                $("#ReSimulateBtn").show();
                loadSimulationWos();
                popup2data();
                landingPage();
                loadProcPlan();
            },
            error: function () {
                alert("An error occurred while freezing.");
            }
        });
    });
    loadSels();
    $("#P27FromDt, #P27ToDt").on("change", function () {
        filterP27Grid();
    });
    $("#P28FromDt, #P28ToDt").on("change", function () {
        filterP28Grid();
    });

    $('#PopupNC10').on('show.bs.modal', function (event) {
        var nclogId = $("#NlogIdP11").val();
        api.getbulk("/workOrder/GetAllNcLog").then((ncdata) => {
            const selectedNcItem = ncdata.find(item => item.nC_Log_status_Id === 1 && item.insp_Outcome_Details_Id == parseInt(nclogId));

            if (selectedNcItem) {
                var id = selectedNcItem.insp_Outcome_Details_Id;
                var balno = selectedNcItem.balloon_No;
                var baldesc = selectedNcItem.balloon_No_Dir;
                var ncdes = selectedNcItem.nC_Descrip;
                var declsup = selectedNcItem.decl_by_Supplier;
                var qnty = selectedNcItem.nC_Qnty;
                var nctrack = selectedNcItem.nC_Tracking_No;
                var loc = selectedNcItem.storage_Location;
                var partno = selectedNcItem.inw_Recpt_Part_No_Name;
                var divhide = "Y"; // This is fixed as per your code
                var parttype = selectedNcItem.partType;
                var partid = selectedNcItem.inw_Recpt_Part_No_Id;
                var locnam = selectedNcItem.locationName;
                var headid = selectedNcItem.inw_Recpt_Header_Id;
                var inspid = selectedNcItem.inw_Insp_Log_Id;
        showPopup10();
        $("#P10ConsentRequired").prop('checked', false);
        var P10FeedbackConditionalAcceptance = document.getElementById('P10FeedbackConditionalAcceptance');
        P10FeedbackConditionalAcceptance.style.border = '';
        var P10NCInslvl1 = document.getElementById('P10NCInslvl1');
        P10NCInslvl1.style.border = '';
        $("#P10RequestToCustomerDiv").hide();
        $("#P10RequestedDateDiv").hide();
        $("#P10FeedbackReceiptDateDiv").hide();
        $("#P10RequestDecisionDiv").hide();
        $("#P10RequestDecisionDiv").addClass('d-none');
        $("#P10FeedbackReceiptDateDiv").addClass('d-none');
        $("#P10FeedbackConditionalAcceptanceDiv").addClass('d-none');
        //loadPartDoc(headid);
        //loadPartDocInsp(headid);
        GetAllNC_Decision_Log(id);
        $("#P10NcRef").val(nctrack);
        $("#P10BallNo").val(balno);
        $("#P10NcQnty").val(qnty);
        $("#P10NCLogId").val(id);
        $("#P10CurrentLoc").val(loc);
        $("#P10NcDesc").val(ncdes);
        $("#P10NcBaldesc").val(baldesc);
        $("#P10NcPartNo").val(locnam);
        $("#P10SpanHeading").text("PO Line Item Inward");
        $("#Span10Partno").text(partno);
        GetRcalog(id);
        if (declsup === 'Y') {
            $("#P10NCChkBySup").prop('checked', true);
        } else {
            $("#P10NCChkBySup").prop('checked', false);
        }
        if (divhide === 'Y') {
            $("#P10RequestToCustomer").prop('readonly', false);
            $("#P10RequestToCustomer").css({
                "pointer-events": "auto",
                "background-color": ""
            });
            $("#P10RequestedDate").prop('readonly', false);
            $("#P10FeedbackReceiptDate").prop('readonly', false);
            $("#P10RequestDecision").prop('readonly', false);
            $("#P10RequestDecision").css({
                "pointer-events": "auto",
                "background-color": ""
            });
            $("#P10FeedbackConditionalAcceptance").prop('readonly', false);
            $("#P10NClvl1").prop('readonly', false);
            $("#P10NClvl1").css({
                "pointer-events": "auto",
                "background-color": ""
            });
            $("#P10NCInslvl1").prop('readonly', false);
            $("#P10Save").show();
            $("#FullRedoDiv").hide();
        } else {
            $("#P10RequestToCustomer").prop('readonly', true);
            $("#P10RequestToCustomer").css({
                "pointer-events": "none",
                "background-color": "#e9ecef"
            });
            $("#P10RequestedDate").prop('readonly', true);
            $("#P10FeedbackReceiptDate").prop('readonly', true);
            $("#P10RequestDecision").prop('readonly', true);
            $("#P10RequestDecision").css({
                "pointer-events": "none",
                "background-color": "#e9ecef"
            });
            $("#P10FeedbackConditionalAcceptance").prop('readonly', true);
            $("#P10NClvl1").prop('readonly', true);
            $("#P10NClvl1").css({
                "pointer-events": "none",
                "background-color": "#e9ecef"
            });
            $("#P10NCInslvl1").prop('readonly', true);
            $("#P10Save").hide();
            $("#FullRedoDiv").show();
        }
        $("#Span10RoutingDiv").hide();
        if (parttype === "SubCon") {
            $("#P10SpanHeading").text("Shop");
            $("#SCmp").show();
            $("#SAssy").hide();
            $("#2SAssy").hide();
            $("#2SCmp").show();
            $("#2SendbehaRm").show();
            $("#2SendRm").show();
            $("#SendRm").show();
            $("#SendbehaRm").show();
            $("#Span10RoutingDiv").show();
            api.getbulk("/WorkOrder/GetRoutings?manufPartId=" + parseInt(partid)).then((data) => {
                api.getbulk("/WorkOrder/RoutingSteps?routingId=" + data[data.length - 1].routingId).then((stepdata) => {
                    var routname = data[data.length - 1].routingName;
                    var opname = stepdata[stepdata.length - 1].stepNumber;
                    var stepId = stepdata[stepdata.length - 1].stepId;
                    $("#Span10Routing").text(routname);
                    $("#Span10OprNo").text(opname + " Input PartNo");

                    api.get("/routings/subcons?stepId=" + stepId).then((subcond) => {
                        data = data.filter(item => item.deleted != 1);
                        var ncval = qnty * parseInt(subcond[subcond.length - 1].costPerPart);
                        $("#P10NcValue").val(ncval);
                    }).catch((error) => {
                    });
                });
            });
        } else {
            $("#SCmp").hide();
            $("#SAssy").hide();
            $("#2SAssy").hide();
            $("#2SCmp").hide();
            $("#2SendbehaRm").show();
            $("#2SendRm").show();
            $("#SendRm").show();
            $("#SendbehaRm").show();
            api.get("/workOrder/GetPartPurchase?partId=" + partid).then((subcond) => {
                var ncval = qnty * parseInt(subcond[subcond.length - 1].price);
                $("#P10NcValue").val(ncval);
            }).catch((error) => {
            });
        }
                api.getbulk("/Employee/GetAllOrgChart").then((data) => {
                    data = data.filter(item => item.level_No === 1);
                    $("#P10NClvl1VM").val(data[data.length - 1].level_No);

                }).catch((error) => {
                });
            }
        });
    });
    $("#P10BtnCLose").on("click", function () {
        $("#PopupNC10").modal("hide");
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
        var wostatus = relatedTarget.data("statusstr");
        var planWOQty = relatedTarget.data("calwoqty");
        var routingid = relatedTarget.data("routingid");
        var startingopno = relatedTarget.data("startingopno");
        var endingopno = relatedTarget.data("endingopno");
        var buildtostock = relatedTarget.data("buildtostock");
        var ppid = relatedTarget.data("ppid");
        var formattedDate = planCompletionDateStr.split("-").reverse().join("-");

        //$("#popup7PartNo").text(partNo);
        //$("#P7partdesc").text(partDesc);
        //$("#HoldPartNoField").val(partNo);
        $("#HolWoComlDt").val(formattedDate);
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

        if (statusstr == "Y") {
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
        var formattedDate = WoComplDate.toISOString();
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
            productionPlanId: parseInt(woid),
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
            buildToStock: buildToStock,
            comment: WoComment
        };

        api.post("/workorder/WoWaitlingpost", rowData).then((data) => {
            //console.log(data);
            $('#wohold').modal('hide');
            loadWoWaitlist();
        }).catch((error) => {
        });
    });
});
function GetRcalog(nclogId) {
    api.getbulk("/workOrder/GetAllCont_RCA_CA_log").then((data) => {
        data = data.filter(item => item.ncLogId === parseInt(nclogId));
        $("#P10Containt").val(data[0].containment_Action);
        $("#P14Containt").val(data[0].containment_Action);
        $("#P14Comment").val(data[0].senior_Feedback);
        $("#P14RCLogId").val(data[0].cont_RCA_CA_LogId);
        if (data[0].cont_RCA_CA_Status_Id === 4) {
            $("#P10DivDescVm").hide();
            $("#P10NClvl1VM").hide();
            $("#P10DivInsDesc").hide();
            $("#P10DivDesc").hide();
        } else {
            $("#P10DivDescVm").show();
            $("#P10NClvl1VM").show();
            $("#P10DivInsDesc").show();
            $("#P10DivDesc").show();
        }
    }).catch((error) => {
        console.log(error);
    });
}
function GetAllNC_Decision_Log(nclogId) {
    api.getbulk("/workOrder/GetAllNC_Decision_Log").then((data) => {
        Popup10Open++;
        $("#P10Save").hide();
        $("#P10Save2").hide();
        for (i = 0; i < data.length; i++) {
            Popup10Open++;
            data = data.filter(item => item.ncLogId === nclogId);
            $("#P10FeedbackReceiptDateDiv").show();
            $("#P10FeedbackConditionalAcceptanceDiv").show();
            $("#P10RequestDecisionDiv").show();
            //$("#P10DivInsDesc").show();
            $("#P10DivRedo").show();
            //$("#P10DivDesc2").show();
            $("#P10DivDesc2VM").show();
            $("#P10DivDescVm").show();
            $("#P10NCInslvl2VM").show();
            $("#P10DivInssDesc2").show();
            $("#P10Save2").show();
            //$("#P10NClvl1VM").show();
            $("#P10RequestToCustomerDiv").show();
            $("#P10RequestedDateDiv").show();
            $("#P10FeedbackReceiptDateDiv").show();
            $("#P10RequestDecisionDiv").show();
            $("#P10RequestDecisionDiv").removeClass('d-none');
            $("#P10FeedbackReceiptDateDiv").removeClass('d-none');
            $("#P10FeedbackConditionalAcceptanceDiv").removeClass('d-none');
            if (data[data.length - 1].cust_Decision_Reqd === 'Y') {
                $("#P10ConsentRequired").prop("checked", true);
                if (data[data.length - 1].cust_Dec_Request === 1 && data[data.length - 1].cust_feedback_Id === 1) {
                    $("#P10NClvl1 option[value=" + 1 + "]").show();
                    $("#P10NClvl1 option[value=" + 2 + "]").show();
                    $("#P10NClvl1 option[value=" + 3 + "]").hide();
                    $("#P10NClvl1 option[value=" + 4 + "]").hide();
                    $("#P10NClvl1 option[value=" + 5 + "]").hide();
                    $("#P10NClvl1 option[value=" + 6 + "]").hide();
                    $("#P10NClvl1 option[value=" + 7 + "]").hide();
                    $("#P10NClvl1 option[value=" + 8 + "]").hide();
                    $("#P10NClvl1 option[value=" + 1 + "]").show();
                    $("#P10NClvl1 option[value=" + 2 + "]").show();
                    $("#P10NClvl1 option[value=" + 3 + "]").hide();
                    $("#P10NClvl1 option[value=" + 4 + "]").hide();
                    $("#P10NClvl1 option[value=" + 5 + "]").hide();
                    $("#P10NClvl1 option[value=" + 6 + "]").hide();
                    $("#P10NClvl1 option[value=" + 7 + "]").hide();
                    $("#P10NClvl1 option[value=" + 8 + "]").hide();
                } else if (data[data.length - 1].cust_Dec_Request === 1 && data[data.length - 1].cust_feedback_Id === 3) {
                    $("#P10NClvl1 option[value=" + 1 + "]").hide();
                    $("#P10NClvl1 option[value=" + 2 + "]").hide();
                    $("#P10NClvl1 option[value=" + 3 + "]").hide();
                    $("#P10NClvl1 option[value=" + 4 + "]").hide();
                    $("#P10NClvl1 option[value=" + 5 + "]").hide();
                    $("#P10NClvl1 option[value=" + 6 + "]").hide();
                    $("#P10NClvl1 option[value=" + 7 + "]").show();
                    $("#P10NClvl1 option[value=" + 8 + "]").hide();
                    $("#P10NClvl2 option[value=" + 1 + "]").hide();
                    $("#P10NClvl2 option[value=" + 2 + "]").hide();
                    $("#P10NClvl2 option[value=" + 3 + "]").hide();
                    $("#P10NClvl2 option[value=" + 4 + "]").hide();
                    $("#P10NClvl2 option[value=" + 5 + "]").hide();
                    $("#P10NClvl2 option[value=" + 6 + "]").hide();
                    $("#P10NClvl2 option[value=" + 7 + "]").show();
                    $("#P10NClvl2 option[value=" + 8 + "]").hide();
                } else if (data[data.length - 1].cust_Dec_Request === 2 && data[data.length - 1].cust_feedback_Id === 3) {
                    $("#P10NClvl1 option[value=" + 1 + "]").hide();
                    $("#P10NClvl1 option[value=" + 2 + "]").hide();
                    $("#P10NClvl1 option[value=" + 3 + "]").hide();
                    $("#P10NClvl1 option[value=" + 4 + "]").hide();
                    $("#P10NClvl1 option[value=" + 5 + "]").hide();
                    $("#P10NClvl1 option[value=" + 6 + "]").hide();
                    $("#P10NClvl1 option[value=" + 7 + "]").show();
                    $("#P10NClvl1 option[value=" + 8 + "]").hide();
                    $("#P10NClvl2 option[value=" + 1 + "]").hide();
                    $("#P10NClvl2 option[value=" + 2 + "]").hide();
                    $("#P10NClvl2 option[value=" + 3 + "]").hide();
                    $("#P10NClvl2 option[value=" + 4 + "]").hide();
                    $("#P10NClvl2 option[value=" + 5 + "]").hide();
                    $("#P10NClvl2 option[value=" + 6 + "]").hide();
                    $("#P10NClvl2 option[value=" + 7 + "]").show();
                    $("#P10NClvl2 option[value=" + 8 + "]").hide();
                } else if (data[data.length - 1].cust_Dec_Request === 1 && data[data.length - 1].cust_feedback_Id === 2) {
                    $("#P10NClvl1 option[value=" + 1 + "]").hide();
                    $("#P10NClvl1 option[value=" + 2 + "]").show();
                    $("#P10NClvl1 option[value=" + 3 + "]").hide();
                    $("#P10NClvl1 option[value=" + 4 + "]").show();
                    $("#P10NClvl1 option[value=" + 5 + "]").hide();
                    $("#P10NClvl1 option[value=" + 6 + "]").hide();
                    $("#P10NClvl1 option[value=" + 7 + "]").hide();
                    $("#P10NClvl1 option[value=" + 8 + "]").hide();
                    $("#P10NClvl2 option[value=" + 1 + "]").hide();
                    $("#P10NClvl2 option[value=" + 2 + "]").show();
                    $("#P10NClvl2 option[value=" + 3 + "]").hide();
                    $("#P10NClvl2 option[value=" + 4 + "]").show();
                    $("#P10NClvl2 option[value=" + 5 + "]").hide();
                    $("#P10NClvl2 option[value=" + 6 + "]").hide();
                    $("#P10NClvl2 option[value=" + 7 + "]").hide();
                    $("#P10NClvl2 option[value=" + 8 + "]").hide();
                } else if (data[data.length - 1].cust_Dec_Request === 2 && data[data.length - 1].cust_Dec_Request === 2) {
                    $("#P10NClvl1 option[value=" + 1 + "]").hide();
                    $("#P10NClvl1 option[value=" + 2 + "]").hide();
                    $("#P10NClvl1 option[value=" + 3 + "]").hide();
                    $("#P10NClvl1 option[value=" + 4 + "]").show();
                    $("#P10NClvl1 option[value=" + 5 + "]").hide();
                    $("#P10NClvl1 option[value=" + 6 + "]").hide();
                    $("#P10NClvl1 option[value=" + 7 + "]").hide();
                    $("#P10NClvl1 option[value=" + 8 + "]").hide();
                    $("#P10NClvl2 option[value=" + 1 + "]").hide();
                    $("#P10NClvl2 option[value=" + 2 + "]").hide();
                    $("#P10NClvl2 option[value=" + 3 + "]").hide();
                    $("#P10NClvl2 option[value=" + 4 + "]").show();
                    $("#P10NClvl2 option[value=" + 5 + "]").hide();
                    $("#P10NClvl2 option[value=" + 6 + "]").hide();
                    $("#P10NClvl2 option[value=" + 7 + "]").hide();
                    $("#P10NClvl2 option[value=" + 8 + "]").hide();
                }
            } else {
                $("#P10ConsentRequired").prop("checked", false);
            }
            if (data[data.length - 1].redoCA === 'Y') {
                $("#P10RedoChkl1").prop("checked", true);
                $("#P10NCInslvl2VM").hide();
                $("#P10DivDesc2VM").hide();
                $("#P10DivDesc2").hide();
            } else {
                $("#P10RedoChkl1").prop("checked", false);
                $("#P10NCInslvl2VM").show();
                $("#P10DivDesc2VM").show();
                $("#P10DivDesc2").show();
            }
            let dateValue = data[data.length - 1].cust_Request_date.split("T")[0];
            let P10FeedbackReceiptDate = data[data.length - 1].cust_feedback_date.split("T")[0];
            $("#P10NcDecId").val(data[data.length - 1].nC_Decision_LogId);
            $("#P10RequestToCustomer").val(data[data.length - 1].cust_Dec_Request);
            $("#P10RequestedDate").val(dateValue);
            $("#P10FeedbackReceiptDate").val(P10FeedbackReceiptDate);
            $("#P10NClvl1").val(data[data.length - 1].nC_Disp_Deci_Lvl1_Id);
            $("#P10NClvl2").val(data[data.length - 1].NC_Disp_Deci_Lvl2_Id);
            $("#P10NCInslvl1").val(data[data.length - 1].nC_Disp_Inst_Lvl1);
            $("#P10NCInslvl2").val(data[data.length - 1].nC_Disp_Inst_Lvl2);
            $("#P10RequestDecision").val(data[data.length - 1].cust_feedback_Id);
            $("#P10FeedbackConditionalAcceptance").val(data[data.length - 1].cust_Feedback_Desc);

        }
        //loadSelectNCDispDecision();
        $("#PopupNC10 :input")
            .not('.btn-close, #PopupNC10Btn') // avoid disabling close or special buttons
            .prop("readonly", true)
            .prop("disabled", true);
    }).catch((error) => {
    });
}
function parseDateTime(dateStr) {
    let [datePart, timePart, meridian] = dateStr.split(" ");
    let [dd, mm, yyyy] = datePart.split("-");
    let fullTimeStr = `${yyyy}-${mm}-${dd} ${timePart} ${meridian}`;
    return new Date(fullTimeStr);
}
function filterP27Grid() {
    var fromDateStr = $("#P27FromDt").val();
    var toDateStr = $("#P27ToDt").val();

    // Convert to Date objects
    var fromDate = fromDateStr ? new Date(fromDateStr) : null;
    var toDate = toDateStr ? new Date(toDateStr) : null;

    // Validation: To Date can't be before From Date
    if (fromDate && toDate && toDate < fromDate) {
        alert("To Date cannot be earlier than From Date.");
        $("#P27ToDt").val(""); // Optional: clear the invalid date
        return;
    }

    $("#P27Grid tbody tr").each(function () {
        var issueDateStr = $(this).find("td:eq(9)").text().trim(); // 10th column (index 9)
        var issueDateParts = issueDateStr.split("-");
        if (issueDateParts.length === 3) {
            var issueDate = new Date(`${issueDateParts[2]}-${issueDateParts[1]}-${issueDateParts[0]}`);

            var show = true;
            if (fromDate && issueDate < fromDate) show = false;
            if (toDate && issueDate > toDate) show = false;

            $(this).toggle(show);
        } else {
            $(this).hide();
        }
    });
}
function filterP28Grid() {
    const fromDateStr = $("#P28FromDt").val(); // yyyy-mm-dd
    const toDateStr = $("#P28ToDt").val();

    const fromDate = fromDateStr ? new Date(fromDateStr) : null;
    const toDate = toDateStr ? new Date(toDateStr) : null;

    // Validation: To Date cannot be before From Date
    if (fromDate && toDate && toDate < fromDate) {
        alert("'To Date' cannot be earlier than 'From Date'.");
        $("#P28ToDt").val("");
        return;
    }

    $("#P28Grid tbody tr").each(function () {
        const cellText = $(this).find("td:eq(7)").text().trim(); // 8th column (index 7): "17-06-2025 01:30 AM"

        if (!cellText) {
            $(this).hide();
            return;
        }

        // Extract just the date part: "17-06-2025"
        const datePart = cellText.split(" ")[0];
        const [dd, mm, yyyy] = datePart.split("-");
        const cellDate = new Date(`${yyyy}-${mm}-${dd}`);

        let showRow = true;
        if (fromDate && cellDate < fromDate) showRow = false;
        if (toDate && cellDate > toDate) showRow = false;

        $(this).toggle(showRow);
    });
}
function calculateActualDurationP11() {
    const startDate = $('#P11ActDate1').val();   // format: YYYY-MM-DD
    const startTime = $('#P11ActTime1').val();   // format: HH:MM
    const endDate = $('#P11ActEndDate1').val();
    const endTime = $('#P11ActEndTime1').val();

    if (startDate && startTime && endDate && endTime) {
        const start = new Date(startDate + 'T' + startTime);
        const end = new Date(endDate + 'T' + endTime);

        if (end < start) {
            $('#P11ActDur').val('');
            alert('Actual End Date / Time must be greater than Actual Start Date / Time.');
            return;
        }

        const diffMs = end - start;
        const diffMins = Math.floor(diffMs / 60000);  // milliseconds to minutes
        const hours = Math.floor(diffMins / 60);
        const minutes = diffMins % 60;

        const formatted = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        $('#P11ActDur').val(formatted);
    }
}
function calculateActualDuration() {
    const startDate = $('#P81ActDate1').val();   // format: YYYY-MM-DD
    const startTime = $('#P81ActTime1').val();   // format: HH:MM
    const endDate = $('#P81ActEndDate1').val();
    const endTime = $('#P81ActEndTime1').val();

    if (startDate && startTime && endDate && endTime) {
        const start = new Date(startDate + 'T' + startTime);
        const end = new Date(endDate + 'T' + endTime);

        if (end < start) {
            $('#P81ActDur').val('');
            alert('Actual End Date / Time must be greater than Actual Start Date / Time.');
            return;
        }

        const diffMs = end - start;
        const diffMins = Math.floor(diffMs / 60000);  // milliseconds to minutes
        const hours = Math.floor(diffMins / 60);
        const minutes = diffMins % 60;

        const formatted = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        $('#P81ActDur').val(formatted);
    }
}
function calculateActualDurationnotavailable() {
    const startDate = $('#P14ActDate1').val();   // format: YYYY-MM-DD
    const startTime = $('#P14ActTime1').val();   // format: HH:MM
    const endDate = $('#P14ActEndDate1').val();
    const endTime = $('#P14ActEndTime1').val();

    if (startDate && startTime && endDate && endTime) {
        const start = new Date(startDate + 'T' + startTime);
        const end = new Date(endDate + 'T' + endTime);

        if (end < start) {
            $('#P81ActDur').val('');
            alert('Actual End Date / Time must be greater than Actual Start Date / Time.');
            return;
        }

        const diffMs = end - start;
        const diffMins = Math.floor(diffMs / 60000);  // milliseconds to minutes
        const hours = Math.floor(diffMins / 60);
        const minutes = diffMins % 60;

        const formatted = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        $('#P14ActDur').val(formatted);
    }
}
function loadMcWaitSetup() {
    $("#preloaderblurred").show();
    api.getbulk("/workOrder/GetAllMcWaitSetupList").then((data) => {
        var tablebody = $("#P28Grid tbody");
        $(tablebody).html(""); // empty tbody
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
        for (let i = 0; i < data.length; i++) {
            let row = AppUtil.ProcessTemplateData("P28GridRow", data[i]);
            let $row = $(row);

            $(tablebody).append($row);
        }
    }).catch((error) => {
        console.error("Failed to load WOs", error);
    });
    $("#preloaderblurred").hide();
}
function loadMoveMatl() {

    api.getbulk("/workOrder/GetAllSimulationMove").then((data) => {

        //let unique = [];
        //let seen = new Set();

        //for (let item of data) {
        //    // Build unique key (exclude routingName/opNo condition)
        //    let key = `${item.issueMovDtStr}|${item.woNumber}|${item.partNo}|${item.routingName}|${item.opNo}`;

        //    // If same issueMovDtStr+woNumber+partNo+routingName but different opNo → allow
        //    // So we use full key including opNo to distinguish
        //    if (!seen.has(key)) {
        //        seen.add(key);
        //        unique.push(item);
        //    }
        //}
        var tablebody = $("#P27Grid tbody");
        $(tablebody).html(""); // empty tbody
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
        for (let i = 0; i < data.length; i++) {
            let row = AppUtil.ProcessTemplateData("P27GridRow", data[i]);
            let $row = $(row);

            $(tablebody).append($row);
        }
    }).catch((error) => {
        console.error("Failed to load WOs", error);
    });
}
function loadWoWaitlist(filterKey = null) {

    api.getbulk("/workOrder/AllProductionWo").then((data) => {
        if (filterKey && P1CountFilterIds[filterKey]) {

            const selectedWoIds = P1CountFilterIds[filterKey];

            data = data.filter(item =>
                selectedWoIds.includes(String(item.woId))
            );
        }
        var tablebody = $("#P1Grid tbody");
        $(tablebody).html(""); // empty tbody
       // data = data.filter(item => item.readyForProd === "Y" && item.woRelease === "Y");  //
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
        for (let i = 0; i < data.length; i++) {
            if (data[i].status === 8) {
                data[i].holdstr = "Y";
            } else {
                data[i].holdstr = "N";
            }
            let rowHtml = AppUtil.ProcessTemplateData("P1GridRow", data[i]);
            let $row = $(rowHtml);
            if (data[i].status === 8) {
                $row.find('.P1gridChk').prop('disabled', true);
            }
            $(tablebody).append($row);
        }
    }).catch((error) => {
        console.error("Failed to load WOs", error);
    });
}
function copyMachineData(shop, name, machineId) {
    console.log("Shop:", shop);
    console.log("Name:", name);
    console.log("Machine ID:", machineId);
    if (mcAdd === 0  ) {
    $("#P81MachinceSel1").val(shop);
    $("#P81MachinceSel2").val(name);
        $("#P81MachinceId").val(machineId);
       
    }
    if (mcNotAdd === 0) {
       
        $("#P14MachinceSel1").val(shop);
        $("#P14MachinceSel2").val(name);
        $("#P14MachinceId").val(machineId);
    }
    if (mcAdd === 11) {
        $("#P11MachinceSel1").val(shop);
        $("#P11MachinceSel2").val(name);
        $("#P11MachinceId").val(machineId);
    }
}
$('#Popup2').on('shown.bs.modal', function () {
    popup2data();



    $("#P2SearchPartNo").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#wolist tbody tr").filter(function () {
            $(this).toggle($(this.children[3]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#wolist tbody");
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

    $("#P2SearchPartDesc").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#wolist tbody tr").filter(function () {
            $(this).toggle($(this.children[3]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#wolist tbody");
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



    $("#P2SearchPartType").on("change", function () {
        var selectedValue = $(this).val();
        if (selectedValue == "0") {
            $("#wolist tbody tr").show();
            return;
        }
        $("#wolist tbody tr").filter(function () {
            $(this).toggle($(this.children[4]).text().toLowerCase().indexOf(selectedValue) > -1)
        });// show only the filtered rows
        var $tableBody = $("#wolist tbody");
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

    $("#P2SearchWoStatus").on("change", function () {
        var selectedValue = $(this).val();
        if (selectedValue == "0") {
            $("#wolist tbody tr").show();
            var $tableBody = $("#wolist tbody");
            $tableBody.find(".norecordsfound").remove();
            return;
        }
        $("#wolist tbody tr").filter(function () {
            $(this).toggle($(this.children[15]).text().toLowerCase().indexOf(selectedValue) > -1)
        });// show only the filtered rows
        var $tableBody = $("#wolist tbody");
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

    $("#P2SearchWo").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#wolist tbody tr").filter(function () {
            $(this).toggle($(this.children[1]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#wolist tbody");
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
function copyMachineNotavailableData(shop, name, machineId) {
    console.log("Shop:", shop);
    console.log("Name:", name);
    console.log("Machine ID:", machineId);
    if (mcNotAdd === 0) {
        $("#P14MachinceSel1").val(shop);
        $("#P14MachinceSel2").val(name);
        $("#P14MachinceId").val(machineId);
    }
    
}
function loadReworkList() {
    var tablebody = $("#P10Grid tbody");
    $(tablebody).html("");//empty tbody

    api.getbulk("/workOrder/GetAllRwk_List").then((data) => {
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
            let row = AppUtil.ProcessTemplateData("P10GridRow", data[i]);

            // Create jQuery object to manipulate the row
            let $row = $(row);

            // If inProcess is not "N", remove Edit and Delete options
            if (data[i].inProcess !== "N") {
                $row.find('.dropdown-menu a:contains("Edit")').remove();
                $row.find('.dropdown-menu a:contains("Delete")').remove();
            }

            $(tablebody).append($row);
        }
    }).catch((error) => {
    });
}
function loadNonWrkList() {
    var tablebody = $("#P8Grid tbody");
    $(tablebody).html("");//empty tbody

    api.getbulk("/workOrder/GetAllNon_Plan_Wk_ListData").then((data) => {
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
            let row = AppUtil.ProcessTemplateData("P8GridRow", data[i]);

            // Create jQuery object to manipulate the row
            let $row = $(row);

            // If inProcess is not "N", remove Edit and Delete options
            if (data[i].inProcess !== "N") {
                $row.find('.dropdown-menu a:contains("Edit")').remove();
                $row.find('.dropdown-menu a:contains("Delete")').remove();
            }

            $(tablebody).append($row);
        }
    }).catch((error) => {
    });
}
function loadSimulationWos() {
    var tablebody = $("#SimWoGrid tbody");
    $(tablebody).html(""); // empty tbody
    $("#preloaderblurred").show();
    api.getbulk("/workOrder/GetAllReadyforProductionWo").then((data) => {
        data.sort((a, b) => {
            const dateA = new Date(a.csStartDate.split("-").reverse().join("-")); // Convert to yyyy-MM-dd
            const dateB = new Date(b.csStartDate.split("-").reverse().join("-"));
            return dateA - dateB;
        });
        let showResimulate = data.some(d => d.dataChange === "Y");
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
        for (let i = 0; i < data.length; i++) {
            data[i].psStartDate = data[i].psStartDate ?? "";
            data[i].psEndDate = data[i].psEndDate ?? "";
            data[i].actStartDateStr = data[i].actStartDateStr ?? "";
            let row = AppUtil.ProcessTemplateData("SimWoGridRow", data[i]);
            let $row = $(row);
           
            const partType = data[i].partType; // assume numeric or string like "Assy"
            const partTypeName = data[i].partTypeName?.toLowerCase() || "";
            const NoOfRoutes = data[i].noOfRoutes;
            const inProduction = "N"; // assume "Y" or "N"

            // === Part Wise Details ===
            if (partTypeName.toLowerCase() === "assembly") {
                $row.find(".dropdown-item:contains('Show Part Wise Details')")
                    .attr("data-filter", data[i].partNo)
                    .attr("data-show-child", "true")
                    .attr("data-disable-filter-bar", "true");
            } else {
                $row.find(".dropdown-item:contains('Show Part Wise Details')").remove();
              //  $row.find(".dropdown-item:contains('Change Routing')").remove(); // This part is unnecessary here; move to Change Routing section.
            }


            // === Opr Wise Details ===
            if (partTypeName.toLowerCase() === "parent cmp") {
                $row.find(".dropdown-item:contains('Show Opr Wise Details')")
                    .attr("data-filter", data[i].partNo);
            } else {
                $row.find(".dropdown-item:contains('Show Opr Wise Details')").remove();
            }


            // === Change Routing ===
            if (partTypeName.toLowerCase() === "parent cmp" && inProduction === "N" && parseInt(NoOfRoutes) > 1) {
                // leave it visible or set attributes if needed
            } else {
                $row.find(".dropdown-item:contains('Change Routing')").remove();
            }

            $(tablebody).append($row);
            $("#SimWoGrid td").css("white-space", "nowrap");
        }
        if (showResimulate) {
            $("#ReSimulateBtn").hide();
        } else {
            $("#ReSimulateBtn").hide();
        }
        $("#preloaderblurred").hide();
    }).catch((error) => {
        console.error("Failed to load WOs", error);
        $("#preloaderblurred").hide();
    });
}
function popup2data() {
    var tablebody = $("#wolist tbody");
    $(tablebody).html(""); // empty tbody
    $("#preloaderblurred").show();
    api.getbulk("/workOrder/EditWOinsimulation").then((data) => {
        data.sort((a, b) => {
            const dateA = new Date(a.csStartDate.split("-").reverse().join("-")); // Convert to yyyy-MM-dd
            const dateB = new Date(b.csStartDate.split("-").reverse().join("-"));
            return dateA - dateB;
        });
        let showResimulate = data.some(d => d.dataChange === "Y");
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
        for (let i = 0; i < data.length; i++) {
            data[i].psStartDate = data[i].psStartDate ?? "";
            data[i].psEndDate = data[i].psEndDate ?? "";
            data[i].actStartDateStr = data[i].actStartDateStr ?? "";
            let row = AppUtil.ProcessTemplateData("wolistRow", data[i]);
            let $row = $(row);

            const partType = data[i].partType; // assume numeric or string like "Assy"
            const partTypeName = data[i].partTypeName?.toLowerCase() || "";
            const NoOfRoutes = data[i].noOfRoutes;
            const inProduction = "N"; // assume "Y" or "N"
            const testData = data[i].testData;

            if (testData === "N") {
                $row.find(".editwo").hide();
            } else {
                $row.find(".editwo").show();
            }
            // === Part Wise Details ===
            if (partTypeName.toLowerCase() === "assembly") {
                $row.find(".dropdown-item:contains('Show Part Wise Details')")
                    .attr("data-filter", data[i].partNo)
                    .attr("data-show-child", "true")
                    .attr("data-disable-filter-bar", "true");
            } else {
                $row.find(".dropdown-item:contains('Show Part Wise Details')").remove();
                //  $row.find(".dropdown-item:contains('Change Routing')").remove(); // This part is unnecessary here; move to Change Routing section.
            }


            // === Opr Wise Details ===
            if (partTypeName.toLowerCase() === "parent cmp") {
                $row.find(".dropdown-item:contains('Show Opr Wise Details')")
                    .attr("data-filter", data[i].partNo);
            } else {
                $row.find(".dropdown-item:contains('Show Opr Wise Details')").remove();
            }


            // === Change Routing ===
            if (partTypeName.toLowerCase() === "parent cmp" && inProduction === "N" && parseInt(NoOfRoutes) > 1) {
                // leave it visible or set attributes if needed
            } else {
                $row.find(".dropdown-item:contains('Change Routing')").remove();
            }

            $(tablebody).append($row);
            $("#wolist td").css("white-space", "nowrap");
        }
        if (showResimulate) {
            $("#ReSimulateBtn").hide();
        } else {
            $("#ReSimulateBtn").hide();
        }
        $("#preloaderblurred").hide();
    }).catch((error) => {
        console.error("Failed to load WOs", error);
        $("#preloaderblurred").hide();
    });
}





let isDataSaved = true; // Set to true only after data is saved

// Trigger browser alert before unload
window.addEventListener('beforeunload', function (e) {
    if (!isDataSaved) {
        e.preventDefault(); // Required for some browsers
        e.returnValue = 'Simulation not completed'; 
    }
});

// Simulate a save action
function saveData() {
    // your save logic here
    isDataSaved = true;
    alert("Data saved successfully!");
}
function loadCustomer() {
    api.get("/masters/customers/").then((data) => {
        var departmentSelect = $("#P1SearchCustomer");
        $(departmentSelect).html("");
        $(departmentSelect).append('<option value="0">--Select Customer--</option>');
        for (i = 0; i < data.length; i++) {
            $(departmentSelect).append('<option value="' + data[i].companyName + '">' + data[i].companyName + '</option>');
        }
    }).catch((error) => {

    });
}
function loadRoutingStep(partId, qnty) {
    var tablebody = $("#P3Grid tbody");
    $(tablebody).html("");//empty tbody
    api.getbulk("/WorkOrder/RoutingStepsMcSub?routingId=" + partId + "&Qnty=" + qnty).then((data) => {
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
            let row = AppUtil.ProcessTemplateData("P3GridRow", data[i]);

            // Create jQuery object to manipulate the row
            let $row = $(row);

            $(tablebody).append($row);
        }
    }).catch((error) => {
    });
}
function loadRouting(partId, qnty, routingid) {
    originalRoutingId = parseInt(routingid);
    var tablebody = $("#P26Grid tbody");
    $(tablebody).html("");//empty tbody
    api.getbulk("/WorkOrder/GetSimRoutings?manufPartId=" + partId + "&Qnty=" + qnty).then((data) => {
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
            let row = AppUtil.ProcessTemplateData("P26GridRow", data[i]);
            let $row = $(row);
            if (parseInt(data[i].routingId) === parseInt(routingid)) {
                $row.find(".P26GridChk").prop("checked", true);
            }
            $(tablebody).append($row);
        }
    }).catch((error) => {
    });
}
function loadMachinceList() {

    var tablebody = $("#P82Grid tbody");
    $(tablebody).html("");//empty tbody

    api.getbulk("/workOrder/GetMachines").then((data) => {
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
            $(tablebody).append(AppUtil.ProcessTemplateData("P82GridRow", data[i]));
        }
    }).catch((error) => {
    });
}
function loadMachincenotList() {

    var tablebody = $("#P92Grid tbody");
    $(tablebody).html("");//empty tbody

    api.getbulk("/workOrder/GetMachines").then((data) => {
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
            $(tablebody).append(AppUtil.ProcessTemplateData("P92Grid", data[i]));
        }
    }).catch((error) => {
    });
}
function loadNotAvlMcTimeslot() {

    var tablebody = $("#P13Grid tbody");
    $(tablebody).html("");//empty tbody

    api.getbulk("/workOrder/GetAllNon_Plan_Wk_ListDataMachinenotavailable").then((data) => {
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
            $(tablebody).append(AppUtil.ProcessTemplateData("P13GridRow", data[i]));
        }
    }).catch((error) => {
    });
}
function loadMachinceType() {
    var compSelect = $("#P82McType");
    $(compSelect).html("");
    $(compSelect).append('<option value="0">--Select Machince Type--</option>');
    api.get("/machine/getmachinetypes").then((data) => {
        for (i = 0; i < data.length; i++) {
            //div_data = "<option value='" +
            //    data[i].machineTypeTypeId + "'>" +
            //    data[i].machineTypeName +
            //    "</option>";
            $(compSelect).append('<option value="' + data[i].machineTypeName + '">' + data[i].machineTypeName + '</option>');
        }
    }).catch((error) => {
        //console.log(error);
    });
    api.get("/department/getdepartments/" + 1).then((data) => {
        var departmentSelect = $("#P82Shop");
        $(departmentSelect).html("");
        $(departmentSelect).append('<option value="0">--Select Shop--</option>');
        for (i = 0; i < data.length; i++) {
            $(departmentSelect).append('<option value="' + data[i].name + '">' + data[i].name + '</option>');
        }
    }).catch((error) => {

    });
    api.get("/WorkOrder/GetAllNon_Plan_Wk_type_List/").then((data) => {
        var departmentSelect = $("#P81NonPlanType");
        $(departmentSelect).html("");
        $(departmentSelect).append('<option value="0">--Select Non Plan Type--</option>');
        for (i = 0; i < data.length; i++) {
            $(departmentSelect).append('<option value="' + data[i].non_Plan_Wk_type_ListId + '">' + data[i].non_Plan_Wk_type_Desc + '</option>');
        }
    }).catch((error) => {

    });
}
function loadMachinceTypenotavailable() {
    var compSelect = $("#P92McType");
    $(compSelect).html("");
    $(compSelect).append('<option value="0">--Select Machince Type--</option>');
    api.get("/machine/getmachinetypes").then((data) => {
        for (i = 0; i < data.length; i++) {
            //div_data = "<option value='" +
            //    data[i].machineTypeTypeId + "'>" +
            //    data[i].machineTypeName +
            //    "</option>";
            $(compSelect).append('<option value="' + data[i].machineTypeName + '">' + data[i].machineTypeName + '</option>');
        }
    }).catch((error) => {
        //console.log(error);
    });
    api.get("/department/getdepartments/" + 1).then((data) => {
        var departmentSelect = $("#P92Shop");
        $(departmentSelect).html("");
        $(departmentSelect).append('<option value="0">--Select Shop--</option>');
        for (i = 0; i < data.length; i++) {
            $(departmentSelect).append('<option value="' + data[i].name + '">' + data[i].name + '</option>');
        }
    }).catch((error) => {

    });
    api.get("/WorkOrder/GetAllNon_Plan_Wk_type_List/").then((data) => {
        var departmentSelect = $("#P14NonPlanType");
        $(departmentSelect).html("");
        $(departmentSelect).append('<option value="0">--Select Non Plan Type--</option>');
        for (i = 0; i < data.length; i++) {
            $(departmentSelect).append('<option value="' + data[i].non_Plan_Wk_type_ListId + '">' + data[i].non_Plan_Wk_type_Desc + '</option>');
        }
    }).catch((error) => {

    });
}



function loadMcShopP13() {

    var compSelect = $("#P13SearchMc");
    $(compSelect).html("");
    $(compSelect).append('<option value="0">--Select Machince--</option>');
    var P14Reason = $("#P14Reason");
    $(P14Reason).html("");
    $(P14Reason).append('<option value="0">--Select Reason--</option>');
    api.get("/machine/GetMachines").then((data) => {
        for (i = 0; i < data.length; i++) {
            $(compSelect).append('<option value="' + data[i].name + '">' + data[i].name + '</option>');
        }
    }).catch((error) => {
    });
    api.get("/workOrder/GetAllMc_not_avl_reason").then((data) => {
        for (i = 0; i < data.length; i++) {
            $(P14Reason).append('<option value="' + data[i].mc_Not_Avl_ReasonId + '">' + data[i].reason_Desc + '</option>');
        }
    }).catch((error) => {
    });
    api.get("/department/getdepartments/" + 1).then((data) => {
        var departmentSelect = $("#P13SearchShop");
        var P14ShopId = $("#P14ShopId");
        $(P14ShopId).html("");
        $(departmentSelect).html("");
        $(P14ShopId).append('<option value="0">--Select Shop--</option>');
        $(departmentSelect).append('<option value="0">--Select Shop--</option>');
        for (i = 0; i < data.length; i++) {
            $(P14ShopId).append('<option value="' + data[i].departmentId + '">' + data[i].name + '</option>');
            $(departmentSelect).append('<option value="' + data[i].name + '">' + data[i].name + '</option>');
        }
    }).catch((error) => {

    });
}
function DeleteMcNotAvl(element) {
    var relatedTarget = $(element);
    var masterdocid = relatedTarget.data("id");
    let confirmval = confirm("Are your sure you want to delete this Machine Non Availability Detail ?", "Yes", "No");
    if (confirmval) {
        api.get("/workOrder/DeleteMc_Timeslot_List?itemMasterDocListId=" + masterdocid).then((data) => {
            loadNotAvlMcTimeslot();
        }).catch((error) => {

        });
    }
}
function DelteNonPlan(element) {
    var relatedTarget = $(element);
    var masterdocid = relatedTarget.data("id");
    let confirmval = confirm("Are your sure you want to delete this Non-Plan Work ?", "Yes", "No");
    if (confirmval) {
        api.get("/workOrder/DeleteNon_Plan_Wk_List?itemMasterDocListId=" + masterdocid).then((data) => {
            loadNonWrkList();
            loadNotAvlMcTimeslot();
        }).catch((error) => {

        });
    }
}

function loadSels() {
    api.get("/department/getdepartments/" + 1).then((data) => {
        var P27toLoc = $("#P27toLoc");
        $(P27toLoc).html("");
        var P27fromLoc = $("#P27fromLoc");
        $(P27fromLoc).html("");
        var P28Shop = $("#P28Shop");
        $(P28Shop).html("");
        $(P27toLoc).append('<option value="0">-Select Shop-</option>');
        $(P28Shop).append('<option value="0">-Select Shop-</option>');
        $(P27fromLoc).append('<option value="0">-Select Shop-</option>');
        $(P27fromLoc).append('<option value="Stores">Stores</option>');
        for (i = 0; i < data.length; i++) {
            $(P27toLoc).append('<option value="' + data[i].name + '">' + data[i].name + '</option>');
            $(P27fromLoc).append('<option value="' + data[i].name + '">' + data[i].name + '</option>');
            $(P28Shop).append('<option value="' + data[i].name + '">' + data[i].name + '</option>');
        }
    }).catch((error) => {

    });
    var P4McName = $("#P28McName");
    $(P4McName).html("");
    $(P4McName).append('<option value="0">--Select Machine--</option>');
    api.get("/machine/getmachines").then((data) => {
        for (i = 0; i < data.length; i++) {
            $(P4McName).append('<option value="' + data[i].name + '">' + data[i].name + '</option>');
        }
    }).catch((error) => {
    });
}
$("#ReSimulateBtn").hide();


function loadProcPlan() {
    $("#preloaderblurred").show();
    api.getbulk("/WorkOrder/GetAllProcPlan").then((data) => {

        var tablebody = $("#ProcPlanGrid tbody");
        $(tablebody).html("");
       // console.log(data);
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

       
            $("#preloaderblurred").hide();
        
    }).catch((error) => {
        $("#preloaderblurred").hide();
    });
}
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
                moq = Math.ceil(moq / childCount); // split MOQ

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
$('#Popup90').on('hidden.bs.modal', function (event) {
    document.getElementById('matlPop').style.filter = 'none';
});
$('#Popup90').on('shown.bs.modal', function (event) {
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
    $("#P90PartNoSpan").text(partno);
    $("#P90PartDescSpan").text(partdesc);
    $("#P90BalQnty").val(qnty);
    $("#P90DateReqd").val(calcdate);
    $("#P90PoQnty").val(qnty);
    $("#P90RptDate").val(calcdate);
    LoadWhereRMWo(procplanId);
});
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


//edit procplan
$('#popup100').on('shown.bs.modal', function (event) {
    $("#P10UnitSpan").text("Nos");
    var newNamevalidate = document.getElementById('P100AgrDate');
    newNamevalidate.style.border = '';
    var P20DelQnty = document.getElementById('P100AddnInfo');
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
    $("#popup100PartNo").text(partno);
    $("#P100partdesc").text(partdesc);
    $("#P100UnitSpan").text(uom);
    $("#P100TotalPoQnty").val(qnty);
    $("#P100CalcReq").val(qnty);
    $("#P100balQnty").val(qnty);
    $("#P100DelQnty").val(qnty);
    $("#P100DateReqd").val(calcdate);
    let [day, month, year] = calcdate.split("-");
    let dateObject = new Date(year, month - 1, day);
    let formattedDate = dateObject.toISOString().split('T')[0];
    $("#P100AgrDate").val(formattedDate);
    $("#P100Moq").val(moq);
    $("#P100Convprice").val(price);
    $("#P100UnitRout").val(price);
    $("#Popup100Woid").val(woid);
    $("#P100AddnInfo").val('');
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

    $("#P100AddNextDel").prop('disabled', true);
    $("#P100SaveWo").prop('disabled', true);
    $("#P100AddnInfo").prop('disabled', true);
    $("#P100AgrDate").prop('disabled', true);
    $("#P100DelQnty").prop('disabled', true);

    $("#flexSwitchCheckDefault").change(function () {

        if ($(this).is(":checked")) {
            // Multiple delivery dates
            $("#multipleDeliverySection").show();
            $("#P10SupplierGrid").show();
            $("#P100AddNextDel").prop('disabled', false);
            $("#P100SaveWo").prop('disabled', false);
            $("#P100AddnInfo").prop('disabled', false);
            $("#P100AgrDate").prop('disabled', false);
            $("#P100DelQnty").prop('disabled', false);
        }
        else {
            // Single delivery date
            $("#P100AgrDate").val(formattedDate);
            $("#P100DelQnty").val(qnty);
            $("#multipleDeliverySection").hide();
            $("#P10SupplierGrid").hide();
            $("#P100AddNextDel").prop('disabled', true);
            $("#P100SaveWo").prop('disabled', true);
            $("#P100AddnInfo").prop('disabled', true);
            $("#P100AgrDate").prop('disabled', true);
            $("#P100DelQnty").prop('disabled', true);

        }

    });

});

$("#P100AddNextDel").on("click", function () {
    $("#P100DelQnty").val('');
    $("#P100AgrDate").val('');
    $("#P100Convprice").val('');
    //$("#P10Supplier").val('');
    $("#Popup100WoSubConId").val('');
    $("#P100AddnInfo").val('');

});
$("#P100AddOtherSupp").on("click", function () {
    $("#P100DelQnty").val('');
    $("#P100AgrDate").val('');
    $("#P100Convprice").val('');
    $("#P100Supplier").val('');
    $("#Popup100WoSubConId").val('');
    $("#P100AddnInfo").val('');

});
$("#btnPurClose").on("click", function () {
    var bal = $("#P100balQnty").val();
    if (subcontotal != 0 && subcontotal < bal) {
        alert("Total Qnty should greater than or equal to the Bal Qnty to Procure (Plan Proc. Qnty) ");
        return false;
    } else {
        loadProcPlan();
        $("#popup100").modal("hide");
    }
});
function LoadSupplierRM(partid, supplierId) {
    api.getbulk("/masters/partpurchasesfor?partId=" + parseInt(partid)).then((data) => {
        const selectElement = $('#P100Supplier');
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
            $("#P100AddOtherSupp").prop("disabled", true);
        } else {
            $("#P100AddOtherSupp").prop("disabled", false);
        }
    }).catch((error) => {
    });
}
$("#P100Supplier").off("change").on("change", function () {

    const supplierId = $(this).val();

    const suppliers = $(this).data("suppliers") || [];

    const selectedSupplier = suppliers.find(
        x => x.pSupplierId == supplierId
    );

    if (selectedSupplier) {

        // Preferred supplier indicator
        if (selectedSupplier.preferredSupplier == 1) {
            $("#P100PreferredSpan").show();
        } else {
            $("#P100PreferredSpan").hide();
        }

        // Update MOQ and Price
        $("#P100Moq").val(selectedSupplier.minimumOrderQuantity);
        $("#P100Convprice").val(selectedSupplier.price);
        $("#P100UnitRout").val(selectedSupplier.price);
    }

});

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

    $("#P100EditProcPlanId").val(procPlanId);
    $("#Popup100Woid").val(parentProcplanId);

    $("#P100Supplier").val(supplierId);
    $("#P100DelQnty").val(qnty);
    $("#P100Convprice").val(price);
    $("#P100Moq").val(moq);
    var dateParts = planReceiptDate.split("-");
    var formattedDate = dateParts[2] + "-" + dateParts[1] + "-" + dateParts[0];

    $("#P100AgrDate").val(formattedDate);
    $("#P100SaveWo").hide();
    $("#P100UpdateWo").show();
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

$("#P100SaveWo").on("click", function () {
  
    var qntys = $("#P100DelQnty").val();
    var P20AgrDate = $("#P100AgrDate").val();
    var P20Convprice = $("#P100Convprice").val();
    var P20Supplier = $("#P100Supplier").val();

    var parentProcPlanId = parseInt($("#Popup100Woid").val());

    if (P20AgrDate.length <= 0) {
        $("#P100AgrDate").css("border", "2px solid red");
        return false;
    } else {
        $("#P100AgrDate").css("border", "");
    }

    // Construct new child ProcPlan
    var rowData = {

        procPlanId: 0,

        // Parent relationship
        parentProcplanId: parentProcPlanId,

        // Supplier details
        supplierId: parseInt(P20Supplier) || 0,
        leadTimeInDays: 0,
        minimumOrderQuantity: parseInt($("#P100Moq").val()) || 0,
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
$("#P100UpdateWo").on("click", function () {

    var qntys = $("#P100DelQnty").val();
    var P20AgrDate = $("#P100AgrDate").val();
    var P20Convprice = $("#P100Convprice").val();
    var P20Supplier = $("#P100Supplier").val();

    var parentProcPlanId = parseInt($("#Popup100Woid").val());
    var procPlanId = parseInt($("#P100EditProcPlanId").val());

    if (P20AgrDate.length <= 0) {
        $("#P100AgrDate").css("border", "2px solid red");
        return false;
    } else {
        $("#P100AgrDate").css("border", "");
    }

    var selectedSupplier = $("#P100Supplier").find(":selected");
    var supplierList = $("#P100Supplier").data("suppliers") || [];
    var supplierData = supplierList.find(x => x.pSupplierId == P20Supplier);

    var rowData = {
        procPlanId: procPlanId,
        parentProcplanId: parentProcPlanId,
        supplierId: parseInt(P20Supplier) || 0,
        leadTimeInDays: supplierData ? supplierData.leadTimeInDays : 0,
        minimumOrderQuantity: parseInt($("#P100Moq").val()) || 0,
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
            $("#P100EditProcPlanId").val(0);
            $("#P100UpdateWo").hide();
            $("#P100SaveWo").show();

            GetAllSubPOCons(parentProcPlanId);
        },
        error: function (error) {
            console.log(error);
        }
    });
});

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
                        $('#popup111').modal('show');
                      /*  $('#popup2').modal('hide');*/
                        document.getElementById('p111WoComplDate').value = planCompletionDateStr.split("-").reverse().join("-");
                        document.getElementById('p111planComplDate').value = planCompletionDateStr.split("-").reverse().join("-");
                        $('#p111PlanWoQty').val(planWOQty);
                        $('#p111SoQty').val(calcWOQty);
                        $('#p111QtyOnHand').val(qtyonhand);
                        $('#p111BalQty').val(calcWOQty - qtyonhand);
                        $('#p111woNumber').text(woNumber);
                        $('#p111partNo').text(partNo);
                        $('#p111P1partdesc').text(partdesc);
                        $('#p111ppid').val(ppid);
                        $('#p111WOID').val(workOrderId);
                        $('#p111SalesOrderId').val(salesOrderId);
                        $('#p111PartId').val(partId);
                       // $('#PartType').val(partType);
                      //  $('#woStatus').val(wostatus);

                        var tablebody = $("#multipleSO tbody");
                        $(tablebody).html("");//empty tbody

                        for (i = 0; i < WOSoTable.length; i++) {
                            $(tablebody).append(AppUtil.ProcessTemplateData("MultipleSoRow", WOSoTable[i]));
                        }


                        if (partType === 1) {
                            $("#p111DivRouting").show();
                            api.getbulk("/WorkOrder/GetRoutings?manufPartId=" + partId).then((data) => {
                                //console.log(data);
                                const selectElement = $('#p111routing');
                                selectElement.prop("disabled", false);
                                $.each(data, (index, item) => {
                                    selectElement.html("");
                                    selectElement.append(`<option value="0">--Select--</option>`);
                                    selectElement.append(`<option value="${item.routingId}">${item.routingName}</option>`);
                                });
                            }).catch((error) => {
                            });
                            $('#p111StartingOpNo').prop("disabled", false);
                            $('#p111EndingOpNo').prop("disabled", false);
                        }
                        else {
                            $("#p111DivRouting").hide();
                            const selectElement = $('#p111routing');
                            selectElement.html("");
                            selectElement.prop("disabled", true);
                            $('#p111StartingOpNo').html("").prop("disabled", true);
                            $('#p111EndingOpNo').html("").prop("disabled", true);
                        }
                    }
                    else if (WOSoTable.length === 1 && partType === 2 && parentLevel == 'Y') {
                        $('#popup33').modal('show');

                        $('#p33soNumber').text(woNumber);
                        $('#p33partNo').text(partNo + partdesc);
                        $("#p33singleWoComplDt").val(
                            planCompletionDateStr.split("-").reverse().join("-")
                        );
                        $("#p33woCompletedBy").text(
                            planCompletionDateStr
                                ? planCompletionDateStr.split("-").reverse().join("-")
                                : ""
                        );
                        $('#p33ppid').val(ppid);
                        $('#p33singleTotalSoQty').val(calcWOQty);
                        $('#p33singleBalSoQty').val(balsoqty);
                        $('#p33singleQtyOnHand').val(qtyonhand);
                        $('#p33singleBalToManuf').val(balsoqty - qtyonhand);

                        $('#p33singleWoNumber').val(woNumber);
                        $('#p33singlePlanWoQty').val(planWOQty);


                        if (partType === 1) {

                            $("#p33popup3divRouting").show().addClass("row");


                            api.getbulk(
                                "/WorkOrder/GetRoutings?manufPartId=" +
                                parseInt(partId)
                            ).then((data) => {

                                const selectElement = $('#p33singleRouting');

                                selectElement.prop("disabled", false);
                                selectElement.html("");

                                if (data.length === 1) {

                                    $('#p33singleRouting').prop('readonly', true);
                                    $('#p33singleRouting').css('pointer-events', 'none');

                                    $.each(data, function (index, item) {

                                        selectElement.append(
                                            `<option value="${item.routingId}">
                            ${item.routingName}
                         </option>`
                                        );

                                    });

                                    var routeId = $('#p33singleRouting').val();

                                    $('#p33singleStartOpNo').prop('readonly', true);
                                    $('#p33singleStartOpNo').css('pointer-events', 'none');

                                    $('#p33singleEndOpNo').prop('readonly', true);
                                    $('#p33singleEndOpNo').css('pointer-events', 'none');

                                    api.getbulk(
                                        "/WorkOrder/RoutingSteps?routingId=" + routeId
                                    ).then((steps) => {

                                        const startddl = $('#p33singleStartOpNo');
                                        const endddl = $('#p33singleEndOpNo');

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

                            $('#p33singleStartOpNo').prop("disabled", false);
                            $('#p33singleEndOpNo').prop("disabled", false);

                            //====================================
                            // Make From
                            //====================================

                            $("#p33ddlmakefrompopup3").empty();

                            api.get(
                                "/masters/SortedMPMakeFromListeditwo?partId=" +
                                partId
                            )
                                .then((data) => {

                                    const uniqueMPF =
                                        [...new Set(data.map(x => x.mpPartId))]
                                            .map(id => data.find(x => x.mpPartId === id));

                                    $("#p33ddlmakefrompopup3").append(
                                        "<option value=''>-- Select Make From --</option>"
                                    );

                                    uniqueMPF.forEach(function (mpm) {

                                        $("#p33ddlmakefrompopup3").append(
                                            "<option value='" + mpm.mpPartId + "'>" +
                                            mpm.inputPartNo +
                                            " / " +
                                            mpm.mfDescription +
                                            "</option>"
                                        );

                                    });

                                    if (uniqueMPF.length === 1) {

                                        $("#p33ddlmakefrompopup3")
                                            .val(uniqueMPF[0].mpPartId)
                                            .prop("disabled", true);
                                    }
                                    else {

                                        $("#p33ddlmakefrompopup3")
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

                            $("#p33popup3divRouting").hide();


                            $('#p33singleRouting')
                                .html("")
                                .prop("disabled", true);

                            $('#p33singleStartOpNo')
                                .html("")
                                .prop("disabled", true);

                            $('#p33singleEndOpNo')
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

                            $('#popup66').modal('show');

                            // popup6 assignments

                            $('#popup66CalcWoQnty').val(calcWOQty);
                            $('#popup66PlanWoQnty').val(planWOQty);
                            $('#popup66ppid').val(ppid);
                            $('#popup66QntyOnHand').val(qtyonhand);
                            $('#popup66BalQnty').val(planWOQty);
                            $('#popup66WoNumber').text(woNumber);
                            $('#popup66PartNo').text(partNo);
                            $('#popup66woid').val(woidstr);
                            $('#popup66soid').val(salesOrderId);
                            $('#popup66partId').val(partId);
                            $('#popup66partType').val(partType);
                            $('#popup66Status').val(wostatus);
                            $('#popup66WoComplDt').val(planCompletionDateStr.split("-").reverse().join("-"));
                            $('#popup66socompletiondate').val(soCompletionDateStr.split("-").reverse().join("-"));
                            LoadCombinedWOList(woidstr)
                        }
                        else {
                            $('#popup44').modal('show');
                            $('#popup44CalcWoQnty').val(calcWOQty);
                            $('#popup44ppid').val(ppid);
                            $('#popup44QntyOnHanf').val(qtyonhand);
                            $('#popup44BalQnty').val(planWOQty);
                            $('#popup44PlanWoQnty').val(planWOQty);
                            $('#popup44WoNumber').text(woNumber);
                            $('#popup44StWoNumber').text(woNumber);
                            $('#popup44PartNo').text(partNo);
                            $('#popup44woid').val(woidstr);
                            $('#popup44soid').val(salesOrderId);
                            $('#popup44partId').val(partId);
                            $('#popup44partType').val(partType);
                            $('#popup44Status').val(wostatus);
                            $('#popup44socompletiondate').val(soCompletionDateStr.split("-").reverse().join("-"));
                            $('#popup44WoComplDt').val(planCompletionDateStr.split("-").reverse().join("-"));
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

            var tablebody = $("#popup66combinedwo tbody");
            tablebody.html("");

            var cumulative = 0;

            $.each(data, function (index, item) {

                cumulative += Number(item.calcWOQty);

                item.cumulativeQty = cumulative;

                tablebody.append(
                    AppUtil.ProcessTemplateData(
                        "Popup66CombinedWoRow",
                        item
                    )
                );
            });

        })
        .catch((error) => {
            console.error(error);
        });
}
$("#p111updateWO").on("click", function () {
    var planwoqty = $('#p111PlanWoQty').val();
    var balqtytomanufacture = $('#p111BalQty').val();
    var wonumber = $('#p111woNumber').text();
    var ppid = $('#p111ppid').val();
    var woid = $('#p111WOID').val();
    var soid = $('#p111SalesOrderId').val();
    var partid = $('#p111PartId').val();
    var WoComplDate = new Date(Date.parse($('#p111WoComplDate').val()));
    var formattedDate = WoComplDate.toISOString();
    var routingid = $("#p111routing").val();
    var makefromid = $("#p111ddlmakefrompopup1").val();
    var startingOpNo = $("#p111StartingOpNo").val();
    var endingOpNo = $("#p111EndingOpNo").val();
    var soqty = $('#p111SoQty').val();
    //var partid = $('#PartId').val();
    var parttype = $('#PartType').val();
    var reqdate = $('#reqdate').val();
    var status = $('#woStatus').val();
    var selectedData = {};
    var rstDt = new Date(Date.parse($('#p111planComplDate').val()));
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

        $('#p111WoComplDate').attr('max', maxDate);

        var selectedDate = $('#p111WoComplDate').val();

        if (selectedDate) {
            var selectedWODate = new Date(selectedDate);

            // Compare dates without time
            selectedWODate.setHours(0, 0, 0, 0);
            leastReqDate.setHours(0, 0, 0, 0);

            if (selectedWODate > leastReqDate) {
                alert("WO Completion Date cannot be later than the earliest SO Required Date.");
                $('#p111WoComplDate').val(maxDate);
                return false;
            }
        }
    }
    if (planwoqty < balqtytomanufacture) {
        alert("Plan WO Qnty should be Greater than Or Equal To Bal Qty to Manufacture");
        $('#p111PlanWoQty').val(balqtytomanufacture);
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

            $("#p111btnPop1Close").click();
            popup2data();
        }).catch((error) => {
           // AppUtil.HandleError("WOForm", error);
            console.log(error);
        });
    } else {
        alert("Please Select atleast one!");
    }
    //}

});


$("#p33singleSaveWo").on("click", function () {
    var ppid = parseInt($("#p33ppid").val());
    var woid = parseInt($("#p33woid").val());
    var soid = parseInt($("#p33soid").val());
    var partid = parseInt($("#p33partId").val());
    var soqty = parseInt($("#p33singleTotalSoQty").val());
    var parttype = parseInt($("#p33partType").val());
    var planWoQty = parseInt($("#p33singlePlanWoQty").val());
    var wonumber = $("#p33singleWoNumber").val();
    var WoComplDate = new Date(Date.parse($('#p33singleWoComplDt').val()));
    var formattedDate = WoComplDate.toISOString();
    var routingid = $("#p33singleRouting").val();
    var startingOpNo = $("#p33singleStartOpNo").val();
    var endingOpNo = $("#p33singleEndOpNo").val();
    var status = parseInt($("#p3Status").val());
    var reloadOption = $("#p3ReloadOption").val();
    // var rstDt = new Date(Date.parse($('#p3woCompletedBy').text()));
    // const restrictDt = new Date(rstDt);
    const woCompletedByText = $('#p33woCompletedBy').text().trim();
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

        $('#p33singleWoComplDt').val(woCompletedByText);
        return false;
    }
    else {
        formattedDate = WoComplDate.toISOString();
    }
    var balqtytomanufacture = parseInt($("#p33singleBalToManuf").val());

    if (planWoQty < balqtytomanufacture) {
        alert("Plan WO Qnty should be Greater than Or Equal To Bal Qty to Manufacture");
        $('#p33singlePlanWoQty').val(balqtytomanufacture);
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
        popup2data();
        $('#popup33').modal('hide');

    }).catch((error) => {
    });

});






$('#popup44').on('hidden.bs.modal', function (event) {
    var $modal = $(this);
    $modal.find('input[type=radio][name=popup44Radiobtn]').unbind('change');
    $modal.find('button[id=popup44SaveWo]').unbind('click');
    $('input[type=radio][name=popup44Radiobtn]').prop('checked', false);
    var tablebody = $("#Popup44Grid tbody");
    $(tablebody).html("");
    popup2data();
});
$('#popup66').on('hidden.bs.modal', function (event) {
    var $modal = $(this);
    $modal.find('input[type=radio][name=popup66Radiobtn]').unbind('change');
    $modal.find('button[id=popup66SaveWo]').unbind('click');
    $('input[type=radio][name=popup66Radiobtn]').prop('checked', false);
    var tablebody = $("#Popup66Grid tbody");
    $(tablebody).html("");
    popup2data();
})

$('#popup44').on('shown.bs.modal', function (event) {
    var showpopup5 = false;
    var calcwoqty = $('#popup44CalcWoQnty').val();
    var planwoqty = $('#popup44PlanWoQnty').val();//  $('#popup44PlanWoQnty').val(planWOQty);
    var qntyOnhand = $('#popup44QntyOnHanf').val();
    var wonumber = $('#popup44WoNumber').text();
    var ppid = $('#popup44ppid').val();
    var woid = $('#popup44woid').val();
    var soid = $('#popup44soid').val();
    var partid = $('#popup44partId').val();
    var parttype = parseInt($('#popup44partType').val());
    var wostatus = $('#popup44Status').val();
    var WoComplDate = $('#popup44WoComplDt').val();
    var SoComplDate = $('#popup44socompletiondate').val();
    //var Compldt = $('#p2PlanComplDate').text();
    var partNo = $('#popup44PartNo').text();
    //var formattedDate = WoComplDate.toISOString();  popup4BalQnty
    var balmaf = planwoqty - qntyOnhand;
    //$('#popup4BalQnty').val(balmaf);
    //$('#popup4PlanWoQnty').val(balmaf);
    var splitwos = [];
    $('input[type=radio][name=popup44Radiobtn]').change(function () {
        if (this.value == "1") {
            showpopup5 = true;
        } else if (this.value == "2") {
            showpopup5 = false;
        } else {
            showpopup5 = false;
        }
    });
    $("#popup44SaveWo").on("click", function () {
        if (showpopup5) {
            $('#popup555').modal('show');
            $("#pup555PatNo").text(partNo);
            //$("#popup5WoComplDtField").val(WoComplDate);
            $("#popup555CalcWoQnty").val(calcwoqty);
            $("#popup555PlanWoQnty").val(planwoqty);
            $("#popup555PlanWoQntyField").val(planwoqty);
            var formattedDate = WoComplDate.split("-").reverse().join("/");
            document.getElementById('popup555WoComplDt').value = WoComplDate;
            //$("#ManualPlanWoQty").val(planwoqty);
            $('#P555DivRouting').show();
            $("#popup555ppid").val(ppid);
            $("#popup555woid").val(woid);
            $("#popup555soid").val(soid);
            $("#popup555popupId").val(4);
            $("#popup555partId").val(partid);
            $("#popup555partType").val(parttype);
            $("#popup555WoNumber").text(wonumber);
            $("#popup555WoNumberField").val(wonumber);
            $("#popup555WoComplDt").val(WoComplDate);
            $("#popup555WoComplDtField").val(WoComplDate);
            $("#popup555Status").val(wostatus);
            $("#popup555QntyOnHand").val(qntyOnhand);
            $("#popup555BalQnty").val(balmaf);
            $("#popup555PlanWoQnty").val(balmaf);
            if (parttype === 1) {

                $("#P555DivRouting").show().addClass("row");

                api.getbulk(
                    "/WorkOrder/GetRoutings?manufPartId=" +
                    parseInt(partid)
                ).then((data) => {

                    const selectElement = $('#popup555Routing');

                    selectElement.prop("disabled", false);
                    selectElement.html("");

                    if (data.length === 1) {

                        $('#popup555Routing').prop('readonly', true);
                        $('#popup555Routing').css('pointer-events', 'none');

                        $.each(data, function (index, item) {

                            selectElement.append(
                                `<option value="${item.routingId}">
                            ${item.routingName}
                         </option>`
                            );

                        });

                        var routeId = $('#popup555Routing').val();

                        $('#popup555StartingOp').prop('readonly', true);
                        $('#popup555StartingOp').css('pointer-events', 'none');

                        $('#popup555EndingOp').prop('readonly', true);
                        $('#popup555EndingOp').css('pointer-events', 'none');

                        api.getbulk(
                            "/WorkOrder/RoutingSteps?routingId=" + routeId
                        ).then((steps) => {

                            const startddl = $('#popup555StartingOp');
                            const endddl = $('#popup555EndingOp');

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

                $('#popup555StartingOp').prop("disabled", false);
                $('#popup555EndingOp').prop("disabled", false);

                //====================================
                // Make From
                //====================================

                $("#ddlMakeFromPopup555").empty();

                api.get(
                    "/masters/SortedMPMakeFromListeditwo?partId=" +
                    partid
                )
                    .then((data) => {

                        const uniqueMPF =
                            [...new Set(data.map(x => x.mpPartId))]
                                .map(id => data.find(x => x.mpPartId === id));

                        $("#ddlMakeFromPopup555").append(
                            "<option value=''>-- Select Make From --</option>"
                        );

                        uniqueMPF.forEach(function (mpm) {

                            $("#ddlMakeFromPopup555").append(
                                "<option value='" + mpm.mpPartId + "'>" +
                                mpm.inputPartNo +
                                " / " +
                                mpm.mfDescription +
                                "</option>"
                            );

                        });

                        if (uniqueMPF.length === 1) {

                            $("#ddlMakeFromPopup555")
                                .val(uniqueMPF[0].mpPartId)
                                .prop("disabled", true);
                        }
                        else {

                            $("#ddlMakeFromPopup555")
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

                $("#P555DivRouting").hide();



                $('#popup555Routing')
                    .html("")
                    .prop("disabled", true);

                $('#popup555StartingOp')
                    .html("")
                    .prop("disabled", true);

                $('#popup555EndingOp')
                    .html("")
                    .prop("disabled", true);
            }
        }
        else {
            var qnty = parseInt(planwoqty);
            var splitnumber = parseInt(document.getElementById("numbersplitwo44").value);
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
                    $("#popup44SplitParentWOId").val(woid);

                    $("#popup44RecombineDiv").show();

                    $("#popup44RecombineWO").prop("checked", false);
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
                    $("#popup44RecombineDiv").hide();
                }
                popup2data();
                var splitSumQty = 0;
                var tablebody = $("#Popup44Grid tbody");
                $(tablebody).html("");//empty tbody

                for (i = 0; i < splitwos.length; i++) {
                    splitSumQty += Number(splitwos[i].calcWOQty || 0);
                    $(tablebody).append(AppUtil.ProcessTemplateData("Popup44GridRow", splitwos[i]));
                }
                $("#popup44SplitSumQty").val(splitSumQty);
                $('input[name="popup44Radiobtn"]').prop('disabled', true);

                $('#numbersplitwo44').prop('disabled', true);

                $('#popup44SaveWo').prop('disabled', true);


            });
            $('#popup44RecombineWO').off('change');

            $('#popup44RecombineWO').on('change', function () {

                if ($(this).is(':checked')) {

                    var parentWOId =
                        $('#popup44SplitParentWOId').val();

                    if (!confirm(
                        'Recombine all split WOs into a single WO?'
                    )) {
                        $(this).prop('checked', false);
                        return;
                    }

                    api.post('/WorkOrder/RecombineSplitWO?parentWOId=' + parentWOId)
                        .then((data) => {

                            alert('WO recombined successfully');
                            var tablebody = $("#Popup44Grid tbody");
                            $(tablebody).html("");//empty tbody
                            $('#popup44RecombineDiv').hide();
                            $('#popup44').modal('hide');
                            $('input[name="popup44Radiobtn"]').prop('disabled', false);

                            $('#numbersplitwo44').prop('disabled', false);
                            $("#popup44SplitSumQty").val(0);
                            $('#popup44SaveWo').prop('disabled', false);


                            popup2data();

                        })
                        .catch((error) => {

                            console.error(error);

                        });
                }

            });

        }
    });
});
$('#popup555Routing').on('change', (e) => {
    const routeId = $(e.target).val();
    // make an API call to get data for select2 based on the selected studentId
    api.getbulk("/WorkOrder/RoutingSteps?routingId=" + routeId).then((data) => {
        //console.log(data);
        const selectElement = $('#popup555StartingOp');
        const selectEndOpNo = $('#popup555EndingOp');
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

                $('#ddlMakeFromPopup555').val(mkPartId).trigger('change');

            }
            else {

                console.log("MkPartId is empty");

                $('#ddlMakeFromPopup555').val("");

            }

        })
        .catch((error) => {

            console.error("GetRoutingById Error:", error);

            $('#ddlMakeFromPopup555').val("");

        });
});





$('#popup66').on('shown.bs.modal', function () {


    var showpopup5 = false;
    var calcwoqty = $('#popup66CalcWoQnty').val();
    var planwoqty = $('#popup66PlanWoQnty').val();
    var bal = $('#popup66BalQnty').val();
    var qntyOnhand = $('#popup66QntyOnHand').val();
    var wonumber = $('#popup66WoNumber').text();
    var ppid = $('#popup66ppid').val();
    var woid = $('#popup66woid').val();
    var soid = $('#popup66soid').val();
    var partid = $('#popup66partId').val();
    var parttype = parseInt($('#popup66partType').val());
    if (parttype === 1) {
        $('#popup66message').show();
    }
    else {
        $('#popup66message').hide();
    }
    var wostatus = $('#popup66Status').val();
    var WoComplDate = $('#popup66WoComplDt').val();
    var SoComplDate = $('#popup66socompletiondate').val();
    //var Compldt = $('#p2PlanComplDate').text();
    var partNo = $('#popup66PartNo').text();
    //var formattedDate = WoComplDate.toISOString();  popup4BalQnty
    var balmaf = planwoqty - qntyOnhand;
    $('#popup66BalQnty').val(balmaf);
    $('#popup66PlanWoQnty').val(balmaf);
    var splitwos = [];
    $('input[type=radio][name=popup66Radiobtn]').change(function () {
        if (this.value == "1") {
            showpopup5 = true;
        } else if (this.value == "2") {
            showpopup5 = false;
        } else {
            showpopup5 = false;
        }
    });




    var totalQty = parseFloat($('#popup66CalcWoQnty').val()) || 0;

    $('#popup66SumWo').val(0);
    $('#popup66SelectedBalQnty').val(totalQty);

    $('#popup66SelectAll').prop('checked', false);

    // Initially disable all checkboxes
    $('.popup66wochk').prop('checked', false);
    $('.popup66wochk').prop('disabled', true);

    function calculatePopup6Totals() {

        var selectedQty = 0;

        $('.popup66wochk:checked').each(function () {

            selectedQty += parseFloat($(this).data('qty')) || 0;

        });

        $('#popup66SumWo').val(selectedQty);
        $('#popup66SelectedBalQnty').val(totalQty - selectedQty);
    }

    // Enable selection after Update WO
    $('#popup66SaveWo').off('click.enableSelection');

    $('#popup66SaveWo').on('click.enableSelection', function () {

        $('.popup66wochk').prop('disabled', true);
        $('.popup66wochk').prop('checked', false);

        var firstChk = $('.popup66wochk').first();

        if (firstChk.length > 0) {
            firstChk.prop('disabled', false);
        }

        $('#popup66SumWo').val(0);
        $('#popup66SelectedBalQnty').val(totalQty);
    });

    // Sequential selection
    $(document).off('change.popup66', '.popup66wochk');

    $(document).on('change.popup66', '.popup66wochk', function () {

        var rows = $('.popup66wochk');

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
    $('#popup66SelectAll').off('change');

    $('#popup66SelectAll').on('change', function () {

        var checked = $(this).is(':checked');

        $('.popup66wochk').prop('disabled', false);
        $('.popup66wochk').prop('checked', checked);

        calculatePopup6Totals();

    });

    // Create WO validation
    $('#popup66CreateWO').off('click');

    $('#popup66CreateWO').on('click', function () {


        if (showpopup5) {
            $('#popup555').modal('show');
            $("#pup555PatNo").text(partNo);
            //$("#popup5WoComplDtField").val(WoComplDate);
            $("#popup555CalcWoQnty").val(calcwoqty);
            $("#popup555PlanWoQnty").val(planwoqty);
            $("#popup555PlanWoQntyField").val(planwoqty);
            $("#popup555WoComplDtField").val(WoComplDate);
            var formattedDate = WoComplDate.split("-").reverse().join("/");
            document.getElementById('popup555WoComplDt').value = WoComplDate;
            //$("#ManualPlanWoQty").val(planwoqty);
            $('#P555DivRouting').show();
            $("#popup555ppid").val(ppid);
            $("#popup555woid").val(woid);
            $("#popup555soid").val(soid);
            $("#popup555popupId").val(6);
            $("#popup555partId").val(partid);
            $("#popup555partType").val(parttype);
            $("#popup555WoNumber").text(wonumber);
            $("#popup555WoNumberField").val(wonumber);
            $("#popup555WoComplDt").val(WoComplDate);
            $("#popup555Status").val(wostatus);
            $("#popup555QntyOnHand").val(qntyOnhand);
            $("#popup555BalQnty").val(balmaf);
            $("#popup555PlanWoQnty").val(balmaf);
            if (parttype === 1) {

                $("#P555DivRouting").show().addClass("row");

                api.getbulk(
                    "/WorkOrder/GetRoutings?manufPartId=" +
                    parseInt(partid)
                ).then((data) => {

                    const selectElement = $('#popup555Routing');

                    selectElement.prop("disabled", false);
                    selectElement.html("");

                    if (data.length === 1) {

                        $('#popup555Routing').prop('readonly', true);
                        $('#popup555Routing').css('pointer-events', 'none');

                        $.each(data, function (index, item) {

                            selectElement.append(
                                `<option value="${item.routingId}">
                            ${item.routingName}
                         </option>`
                            );

                        });

                        var routeId = $('#popup555Routing').val();

                        $('#popup555StartingOp').prop('readonly', true);
                        $('#popup555StartingOp').css('pointer-events', 'none');

                        $('#popup555EndingOp').prop('readonly', true);
                        $('#popup555EndingOp').css('pointer-events', 'none');

                        api.getbulk(
                            "/WorkOrder/RoutingSteps?routingId=" + routeId
                        ).then((steps) => {

                            const startddl = $('#popup555StartingOp');
                            const endddl = $('#popup555EndingOp');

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

                $('#popup555StartingOp').prop("disabled", false);
                $('#popup555EndingOp').prop("disabled", false);

                //====================================
                // Make From
                //====================================

                $("#ddlMakeFromPopup555").empty();

                api.get(
                    "/masters/SortedMPMakeFromListeditwo?partId=" +
                    partid
                )
                    .then((data) => {

                        const uniqueMPF =
                            [...new Set(data.map(x => x.mpPartId))]
                                .map(id => data.find(x => x.mpPartId === id));

                        $("#ddlMakeFromPopup555").append(
                            "<option value=''>-- Select Make From --</option>"
                        );

                        uniqueMPF.forEach(function (mpm) {

                            $("#ddlMakeFromPopup555").append(
                                "<option value='" + mpm.mpPartId + "'>" +
                                mpm.inputPartNo +
                                " / " +
                                mpm.mfDescription +
                                "</option>"
                            );

                        });

                        if (uniqueMPF.length === 1) {

                            $("#ddlMakeFromPopup555")
                                .val(uniqueMPF[0].mpPartId)
                                .prop("disabled", true);
                        }
                        else {

                            $("#ddlMakeFromPopup555")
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

                $("#P555DivRouting").hide();



                $('#popup555Routing')
                    .html("")
                    .prop("disabled", true);

                $('#popup555StartingOp')
                    .html("")
                    .prop("disabled", true);

                $('#popup555EndingOp')
                    .html("")
                    .prop("disabled", true);
            }
        }
        else {
            var rows = $('.popup66wochk');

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

            $('.popup66wochk:checked').each(function () {

                selectedIds.push($(this).data('woid'));

            });

            if (selectedIds.length === 0) {

                alert('Please select at least one WO.');

                return;
            }

            console.log(selectedIds);
            var qnty = parseInt(planwoqty);
            var splitnumber = parseInt(document.getElementById("numbersplitwopopup66").value);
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

                    $("#popup66SplitParentWOId").val(woid);

                    $("#popup66RecombineDiv").show();

                    $("#popup66RecombineWO").prop("checked", false);

                }
                else {

                    $("#popup66RecombineDiv").hide();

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
                /*loadWO();*/
                var splitSumQty = 0;
                var tablebody = $("#Popup66Grid tbody");
                $(tablebody).html("");//empty tbody

                for (i = 0; i < splitwos.length; i++) {
                    splitSumQty += Number(splitwos[i].calcWOQty || 0);
                    $(tablebody).append(AppUtil.ProcessTemplateData("Popup66GridRow", splitwos[i]));
                }
                $("#popup66SplitSumQty").val(splitSumQty);
                $('input[name="popup66Radiobtn"]').prop('disabled', true);

                $('#numbersplitwopopup66').prop('disabled', true);

                $('#popup66SaveWo').prop('disabled', true);

                $('#popup66CreateWO').prop('disabled', true);

                $('.popup66wochk').prop('disabled', true);

                $('#popup66SelectAll').prop('disabled', true);
            });
            $('#popup66RecombineWO').off('change');

            $('#popup66RecombineWO').on('change', function () {

                if ($(this).is(':checked')) {

                    var parentWOId =
                        $('#popup66SplitParentWOId').val();

                    if (!confirm(
                        'Recombine all split WOs into a single WO?'
                    )) {
                        $(this).prop('checked', false);
                        return;
                    }

                    api.post('/WorkOrder/RecombineSplitWO?parentWOId=' + parentWOId)
                        .then((data) => {

                            alert('WO recombined successfully');
                            var tablebody = $("#Popup66Grid tbody");
                            $(tablebody).html("");//empty tbody
                            $('#popup66RecombineDiv').hide();
                            $('#popup66').modal('hide');
                            $('input[name="popup66Radiobtn"]').prop('disabled', false);

                            $('#numbersplitwopopup66').prop('disabled', false);

                            $('#popup66SaveWo').prop('disabled', false);

                            $('#popup66CreateWO').prop('disabled', false);

                            $('.popup66wochk').prop('disabled', true);

                            $('#popup66SelectAll').prop('disabled', false);
                            popup2data();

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


$("#popup555SaveWo").on("click", function () {
    var ppid = parseInt($("#popup555ppid").val());
    var woid = parseInt($("#popup555woid").val());
    var popup = parseInt($("#popup555popupId").val());
    var soid = parseInt($("#popup555soid").val());
    var partid = parseInt($("#popup555partId").val());
    var parttype = parseInt($("#popup555partType").val());
    var wostatus = parseInt($("#popup555Status").val());
    var soqty = parseInt($("#popup555CalcWoQnty").val());
    var planWoQty = parseInt($("#popup555PlanWoQntyField").val());
    var makefromid = parseInt($("#ddlMakeFromPopup555").val());
    var wonumber = $("#popup555WoNumberField").val();
    var WoComplDate = new Date(Date.parse($('#popup555WoComplDtField').val()));
    var formattedDate;
    var routingid = $("#popup555Routing").val();
    var startingOpNo = $("#popup555StartingOp").val();
    var endingOpNo = $("#popup555EndingOp").val();
    var compldt = $("#popup555WoComplDt").val();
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
        $('#popup555').modal('hide');
        if (popup == 4) {
            $('#popup44').modal('hide');
        }
        if (popup == 6) {
            $('#popup66').modal('hide');
        }
       // popup2data();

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
function loadSplitWOs(parentWoId, popup) {
    if (popup == 4) {
        $("#preloaderblurred").show();

        api.get("/WorkOrder/GetManualSplitWOs?parentWoId=" + parentWoId).then((data) => {

            var tablebody = $("#Popup44Grid tbody");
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

                $(tablebody).append(AppUtil.ProcessTemplateData("Popup44GridRow", data[i]));
            }

            $("#preloaderblurred").hide();

        }).catch((error) => {
            $("#preloaderblurred").hide();
        });
    }
    if (popup == 6) {
        $("#preloaderblurred").show();

        api.get("/WorkOrder/GetManualSplitWOs?parentWoId=" + parentWoId).then((data) => {

            var tablebody = $("#Popup66Grid tbody");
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

                $(tablebody).append(AppUtil.ProcessTemplateData("Popup66GridRow", data[i]));
            }

            $("#preloaderblurred").hide();

        }).catch((error) => {
            $("#preloaderblurred").hide();
        });
    }


}
function loadWO() {
    api.getbulk("/WorkOrder/AllProductionWo").then((data) => {

        data = data.filter(item => item.testData === "Y");
        var disableButtons = false;
        for (i = 0; i < data.length; i++) {

            const testData = data[i].testData;
            




            if (testData === "Y" && data[i].redoDetailedPlanning == 1) {
                disableButtons = true;
            }


        }
        if (disableButtons) {
            $("#simulate").prop("disabled", true);
            $("#FreezeBtn").prop("disabled", true);
        }
        else {
            $("#simulate").prop("disabled", false);
            $("#FreezeBtn").prop("disabled", false);
        }

    }).catch((error) => {
    });
}

