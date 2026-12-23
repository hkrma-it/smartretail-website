/**
 * @package Helix Ultimate Framework
 * @author JoomShaper https://www.joomshaper.com
 * @copyright Copyright (c) 2010 - 2018 JoomShaper
 * @license http://www.gnu.org/licenses/gpl-2.0.html GNU/GPLv2 or Later
*/

jQuery(function ($) {
    // Stikcy Header
    if ($('body').hasClass('sticky-header')) {
        var header = $('#sp-header');

        if($('#sp-header').length) {
            var headerHeight = header.outerHeight();
            var stickyHeaderTop = header.offset().top;
            header.before('<div class="nav-placeholder"></div>');
            var stickyHeader = function () {
                var scrollTop = $(window).scrollTop();
                if (scrollTop > stickyHeaderTop) {
                    header.addClass('header-sticky');
                   $('.nav-placeholder').height(headerHeight);
                } else {
                    if (header.hasClass('header-sticky')) {
                        header.removeClass('header-sticky');
                        $('.nav-placeholder').height('inherit');
                    }
                }
            };
            stickyHeader();
            $(window).scroll(function () {
                stickyHeader();
            });
        }

        if ($('body').hasClass('layout-boxed')) {
            var windowWidth = header.parent().outerWidth();
            header.css({"max-width": windowWidth, "left": "auto"});
        }
    }

    // go to top
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.sp-scroll-up').fadeIn();
        } else {
            $('.sp-scroll-up').fadeOut(400);
        }
    });

    $('.sp-scroll-up').click(function () {
        $("html, body").animate({
            scrollTop: 0
        }, 600);
        return false;
    });

    // Preloader
    $(window).on('load', function () {
        $('.sp-preloader').fadeOut(500, function() {
            $(this).remove();
        });
    });

    //mega menu
    $('.sp-megamenu-wrapper').parent().parent().css('position', 'static').parent().css('position', 'relative');
    $('.sp-menu-full').each(function () {
        $(this).parent().addClass('menu-justify');
    });

    // Offcanvs
    $('#offcanvas-toggler').on('click', function (event) {
        event.preventDefault();
        $('.offcanvas-init').addClass('offcanvas-active');
    });

    $('.close-offcanvas, .offcanvas-overlay').on('click', function (event) {
        event.preventDefault();
        $('.offcanvas-init').removeClass('offcanvas-active');
    });
    
    $(document).on('click', '.offcanvas-inner .menu-toggler', function(event){
        event.preventDefault();
        $(this).closest('.menu-parent').toggleClass('menu-parent-open').find('>.menu-child').slideToggle(400);
    });

    //Tooltip
    $('[data-toggle="tooltip"]').tooltip();

    // Article Ajax voting
    $('.article-ratings .rating-star').on('click', function (event) {
        event.preventDefault();
        var $parent = $(this).closest('.article-ratings');

        var request = {
            'option': 'com_ajax',
            'template': template,
            'action': 'rating',
            'rating': $(this).data('number'),
            'article_id': $parent.data('id'),
            'format': 'json'
        };

        $.ajax({
            type: 'POST',
            data: request,
            beforeSend: function () {
                $parent.find('.fa-spinner').show();
            },
            success: function (response) {
                var data = $.parseJSON(response);
                $parent.find('.ratings-count').text(data.message);
                $parent.find('.fa-spinner').hide();

                if(data.status)
                {
                    $parent.find('.rating-symbol').html(data.ratings)
                }

                setTimeout(function(){
                    $parent.find('.ratings-count').text('(' + data.rating_count + ')')
                }, 3000);
            }
        });
    });

    //  Cookie consent
    $('.sp-cookie-allow').on('click', function(event) {
        event.preventDefault();
        
        var date = new Date();
        date.setTime(date.getTime() + (30 * 24 * 60 * 60 * 1000));
        var expires = "; expires=" + date.toGMTString();               
        document.cookie = "spcookie_status=ok" + expires + "; path=/";

        $(this).closest('.sp-cookie-consent').fadeOut();
    });

    $(".btn-group label:not(.active)").click(function(){
        var label = $(this);
        var input = $('#' + label.attr('for'));
        
        if (!input.prop('checked')) {
            label.closest('.btn-group').find("label").removeClass('active btn-success btn-danger btn-primary');
            if (input.val() === '') {
                label.addClass('active btn-primary');
            } else if (input.val() == 0) {
                label.addClass('active btn-danger');
            } else {
                label.addClass('active btn-success');
            }
            input.prop('checked', true);
            input.trigger('change');
        }
        var parent = $(this).parents('#attrib-helix_ultimate_blog_options'); 
        if( parent ){ 
            showCategoryItems( parent, input.val() )
        }
    });
    $(".btn-group input[checked=checked]").each(function()
    {
        if ($(this).val() == '') {
            $("label[for=" + $(this).attr('id') + "]").addClass('active btn btn-primary');
        } else if ($(this).val() == 0) {
            $("label[for=" + $(this).attr('id') + "]").addClass('active btn btn-danger');
        } else {
            $("label[for=" + $(this).attr('id') + "]").addClass('active btn btn-success');
        }
        var parent = $(this).parents('#attrib-helix_ultimate_blog_options'); 
        if( parent ){
            parent.find('*[data-showon]').each( function() {
                $(this).hide();
            })
        }
    });
    

    function showCategoryItems(parent, value){
        var controlGroup = parent.find('*[data-showon]'); 
        controlGroup.each( function() {
            var data = $(this).attr('data-showon')
            data = typeof data !== 'undefined' ? JSON.parse( data ) : []
            if( data.length > 0 ){
                if(typeof data[0].values !== 'undefined' && data[0].values.includes( value )){
                    $(this).slideDown();
                }else{
                    $(this).hide();
                }
            }
        })
    }

    $(window).on('scroll', function(){
        var scrollBar = $(".sp-reading-progress-bar");
        if( scrollBar.length > 0 ){
            var s = $(window).scrollTop(),
                d = $(document).height(),
                c = $(window).height();
            var scrollPercent = (s / (d - c)) * 100;
            const postition = scrollBar.data('position')
            if( postition === 'top' ){
                var sticky = $('.header-sticky');
                if( sticky.length > 0 ){
                    sticky.css({ top: scrollBar.height() })
                }else{
                    sticky.css({ top: 0 })
                }
            }
            scrollBar.css({width: `${scrollPercent}%` })
        }
            
    });

    /***** Folium's Code ******/
    //award svg
    if($('.award-item').length>0){
        $('.award-item').each(function() {
            $(this).prepend(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 315 93"><g fill="none" fill-rule="evenodd" class="page-1"><path fill="#BBCDFF" fill-rule="nonzero" d="M23.7827173,0.58084 L298.782717,53.54924 C308.196818,55.36251 315,63.60112 315,73.18826 L315,93 L0,93 L0,20.21986 C0,9.17417 8.954305,0.21986 20,0.21986 C21.2695048,0.21986 22.5361259,0.34074 23.7827173,0.58084 Z" class="page-1__mask-copy-7"/></g></svg>`);
        })
    }

    //devloper version hero svg
    if($('#developer-hero-section').length>0){
        $("#developer-hero-section").prepend(`<svg xmlns="http://www.w3.org/2000/svg" width="668" height="967" viewBox="0 0 668 967"><defs><filter id="a" width="104%" height="103.4%" x="-2%" y="-1.7%" filterUnits="objectBoundingBox"><feGaussianBlur in="SourceGraphic" stdDeviation="7"/></filter></defs><g fill="none" fill-rule="evenodd" opacity=".175">
        <path stroke-width="3" d="M1099 153.142c-25.005 0-345.113 138.967-390.082 486.965-44.969 347.998-382.71 656.248-526.073 677.849-143.363 21.6 295.638-375.398 311.272-561.123 15.634-185.726 407.847-437.484 389.843-603.691-18.003-166.208-171.56 229.966-310.2 281.966s30.558 266.538-338.013 508.767c-368.57 242.228 12.964-128.77 101.063-303.768 88.1-175 4.05-468.451 342.113-507.691 338.062-39.24-253.997-238.426-298.055-57.866-44.058 180.56-521.046 888.94-340.05 1157.246 180.994 268.306-29.065-80.692 142.027-138.692 171.092-58 157.512-177.01 234.392-227.999" filter="url(#a)" transform="translate(-425 -174)"/>
        <path d="M674-20.858c-25.005 0-345.113 138.967-390.082 486.965-44.969 347.998-382.71 656.248-526.073 677.849-143.363 21.6 295.638-375.398 311.272-561.123C84.751 397.107 476.964 145.349 458.96-20.858c-18.003-166.208-171.56 229.966-310.2 281.966s30.558 266.538-338.013 508.767c-368.57 242.228 12.964-128.77 101.063-303.768 88.1-175 4.05-468.451 342.113-507.691C591.985-80.824-.074-280.01-44.132-99.45-88.19 81.11-565.178 789.49-384.182 1057.796c180.994 268.306-29.065-80.692 142.027-138.692 171.092-58 157.512-177.01 234.392-227.999"/></g></svg>`);
    }

    //For react only
    var observer = new MutationObserver(function (mutations) {
        mutations.forEach(function (mutation) {
            var newNodes = mutation.addedNodes;
            if (newNodes !== null) {
                var $nodes = $(newNodes);

                $nodes.each(function () {
                    var $node = $(this);

                    $node.find('.award-item').each(function () {
                        $(this).prepend(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 315 93">
                        <g fill="none" fill-rule="evenodd" class="page-1"><path fill="#BBCDFF" fill-rule="nonzero" d="M23.7827173,0.58084 L298.782717,53.54924 C308.196818,55.36251 315,63.60112 315,73.18826 L315,93 L0,93 L0,20.21986 C0,9.17417 8.954305,0.21986 20,0.21986 C21.2695048,0.21986 22.5361259,0.34074 23.7827173,0.58084 Z" class="page-1__mask-copy-7"/></g></svg>`);
                    });
                    
                    $node.find('.sppb-addon-folium-gallery').each(function () {
                        $(this).bxSlider({
                            minSlides: 2,
                            moveSlides: 1,
                            mode: "vertical",
                            pager: false,
                            prevText: "<i></i>",
                            nextText: "<i></i>",
                            auto: true,
                            adaptiveHeight:true,
                            slideMargin: 30,
                            infiniteLoop: true,
                            autoHover: true,
                            touchEnabled:true,
                            autoStart:true,
                        });
                    });
                });
            }
        });
    });

    var config = {
        childList: true,
        subtree: true
    };
    // Pass in the target node, as well as the observer options
    observer.observe(document.body, config);
});
