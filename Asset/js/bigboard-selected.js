$(document).ready(function() {
    // scope switcher : use a delegated handler so the CSP can stay strict
    $('body').on('change', '#bigboard-portfolio-scope', function() {
        window.location.href = this.value;
    });
    // select : clear all
    $('body').on('click', '#clearAll', function() {
        $("input[type='checkbox']:checked").click();
    });
    // select : select all
    $('body').on('click', '#selectAll', function() {
        $("input[type='checkbox']:not(:checked)").click();
    });
    // select : add starred projects to selection
    $('body').on('click', '#addStar', function() {
        $("input[type='checkbox'][class='fav']:not(:checked)").click();
    });
    // select : elect only starred projects
    $('body').on('click', '#onlyStar', function() {
        $("input[type='checkbox']:checked").click();
        $("input[type='checkbox'][class='fav']:not(:checked)").click();
    });
});