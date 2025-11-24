$(document).ready(function () { 
    //Open settings
    $(".btn-config-list").on("click", function(){
        $("#cdsModal").css("visibility", "visible");
    });

    //Close settings & filters(X)
    $(".modal-btn-exit").on("click", function(){
        $(".modal").css("visibility","hidden");
    });

    // Close clicking outside the box
    $(window).on("click", function(e){
        if($(e.target).is("#cdsModal")){
            $("#cdsModal").css("visibility","hidden");
        }
    });

    // Save
    $(".save-btn").on("click", function(){
        alert("Colunas guardadas!");
        $(".modal").css("visibility","hidden");
    });


    
    //Open filters
    $("#filter-action-btn").on("click", function(){
        $("#cdsModalFilters").css("visibility", "visible");
    });

    // Close clicking outside the box
    $(window).on("click", function(e){
        if($(e.target).is("#cdsModalFilters")){
            $("#cdsModalFilters").css("visibility","hidden");
        }
    });


    //Check & change table checkboxes status
    $("#checkAll").on("change", function () {
        let checkStatus = $(this).is(":checked");

        $(".row-check").prop("checked", checkStatus);
    });

    //Active tab (header)
    $(".tabs-header-left").on("click", function (e){
        e.preventDefault();
        $(".tabs-header-left").removeClass("active-tab");
        $(this).addClass("active-tab");
    });
});