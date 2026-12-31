
$(document).ready(function () {

    $("#shopsearchNcLoc").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#NcGridShop tbody tr").filter(function () {
            $(this).toggle($(this.children[1]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#NcGridShop tbody");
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
    $("#shopsearchPartNo").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#NcGridShop tbody tr").filter(function () {
            $(this).toggle($(this.children[2]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#NcGridShop tbody");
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
    $("#shopsearchPartType").on("change", function () {
        var value = $(this).val().toLowerCase();
        var selectedText = $("#shopsearchPartType option:selected").text().trim().toLowerCase();
        if (value != "0") {
            $("#NcGridShop tbody tr").filter(function () {
                $(this).toggle($(this.children[5]).text().toLowerCase().indexOf(selectedText) > -1)
            });
            var $tableBody = $("#NcGridShop tbody");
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
            $("#NcGridShop tbody tr").show();
            var $tableBody = $("#NcGridShop tbody");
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






    $("#inwardsearchNcLoc").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#NcGridInward tbody tr").filter(function () {
            $(this).toggle($(this.children[1]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#NcGridInward tbody");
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
    $("#inwardsearchPartNo").on("keyup", function () {
        var value = $(this).val().toLowerCase();
        $("#NcGridInward tbody tr").filter(function () {
            $(this).toggle($(this.children[2]).text().toLowerCase().indexOf(value) > -1)
        });
        var $tableBody = $("#NcGridInward tbody");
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
    $("#inwardsearchPartType").on("change", function () {
        var value = $(this).val().toLowerCase();
        var selectedText = $("#inwardsearchPartType option:selected").text().trim().toLowerCase();
        if (value != "0") {
            $("#NcGridInward tbody tr").filter(function () {
                $(this).toggle($(this.children[5]).text().toLowerCase().indexOf(selectedText) > -1)
            });
            var $tableBody = $("#NcGridInward tbody");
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
            $("#NcGridInward tbody tr").show();
            var $tableBody = $("#NcGridInward tbody");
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
    loadNCshopdisposal();
    loadNCinwarddisposal();

});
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
        for (i = 0; i < data.length; i++) {

            $(tablebody).append(AppUtil.ProcessTemplateData("NcGridRowShop", data[i]));

        }
       

        $("#preloaderblurred").hide();
        //loadSelectNCDispDecision();
    }).catch((error) => {
        console.error("NC Log fetch error:", error);
        $("#preloaderblurred").hide();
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
        for (i = 0; i < data.length; i++) {

            $(tablebody).append(AppUtil.ProcessTemplateData("NcGridRowInward", data[i]));

        }


        $("#preloaderblurred").hide();
        //loadSelectNCDispDecision();
    }).catch((error) => {
        console.error("NC Log fetch error:", error);
        $("#preloaderblurred").hide();
    });



}
