// var lazyLoadInstance = new LazyLoad({
// });

// them affix vao header khi scroll
var affix = $('.header_menu');
$(window).scroll(function () {
    if ($(window).scrollTop() > 100) {
        affix.addClass('affix');
    } else {
        affix.removeClass('affix');
    }
});

// hien thi nut back to top 
var scroll = $('.to_top');
$(window).scroll(function () {
    if ($(window).scrollTop() > 100) {
        scroll.addClass('scroll');
    } else {
        scroll.removeClass('scroll');
    }
});

// scroll to top
var btn = $('.to_top');
btn.on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, '300');
});

if (window.innerWidth < 767) {
    // hien thi nut back to top 
    var scroll = $('.to_top_mb');
    $(window).scroll(function () {
        if ($(window).scrollTop() > 100) {
            scroll.addClass('scroll');
        } else {
            scroll.removeClass('scroll');
        }
    });

    // scroll to top
    var btn = $('.to_top_mb');
    btn.on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, '300');
    });
}

// set height
if (window.innerWidth > 767) {
    var dv_height = 0;
    $('.dv_height').each(function () {
        if (dv_height < $(this).height()) {
            dv_height = $(this).height();
        };
    });
    $('.dv_height').height(dv_height);
}

// open menu mobile 
let menu_box = $(".menu_mb_box");
let overlay = $(".overlay");
$(".mb_menu").click(function () {
    menu_box.addClass("open");
    overlay.addClass("active");
});
$(".menu_mb_close").click(function () {
    menu_box.removeClass("open");
    overlay.removeClass("active");
});
$(".overlay").click(function () {
    menu_box.removeClass("open");
    overlay.removeClass("active");
});
$(".open_lv2_1").click(function () {
    $(this).find('.menumb_lv2_1').addClass("open");
});
$(".arrow_back").click(function (e) {
    e.stopPropagation();
    $(".menumb_lv2_1").removeClass("open");
});


// owlCarousel 
var nav_prev = `<svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="-0.75" y="0.75" width="43.5" height="43.5" rx="21.75" transform="matrix(-1 0 0 1 43.5 0)" stroke="white" stroke-width="1.5"/>
<g clip-path="url(#clip0_7271_97)">
<path fill-rule="evenodd" clip-rule="evenodd" d="M17.8128 23.2465L30 23.2465V21.7535L17.8128 21.7535L22.4368 17.0556L21.3978 16L15 22.5L21.3978 29L22.4368 27.9444L17.8128 23.2465Z" fill="white"/>
</g>
<defs>
<clipPath id="clip0_7271_97">
<rect width="13" height="15" fill="white" transform="matrix(0 1 1 0 15 16)"/>
</clipPath>
</defs>
</svg>
`;
var nav_next = `<svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.75" y="0.75" width="43.5" height="43.5" rx="21.75" stroke="white" stroke-width="1.5"/>
<g clip-path="url(#clip0_7272_98)">
<path fill-rule="evenodd" clip-rule="evenodd" d="M27.1872 23.2465L15 23.2465V21.7535L27.1872 21.7535L22.5632 17.0556L23.6022 16L30 22.5L23.6022 29L22.5632 27.9444L27.1872 23.2465Z" fill="white"/>
</g>
<defs>
<clipPath id="clip0_7272_98">
<rect width="13" height="15" fill="white" transform="matrix(0 1 -1 0 30 16)"/>
</clipPath>
</defs>
</svg>
`;

$('.test_slide').owlCarousel({
    loop: false,
    margin: 0,
    nav: false,
    dots: false,
    center: true,
    stagePadding: 400,
    responsive: {
        0: {
            items: 1,
        }
    }
})

$('.hbanner_slide').owlCarousel({
    loop: true,
    margin: 20,
    nav: false,
    dots: false,
    autoplay: true,
    autoplayTimeout: 3000,
    // navText: [nav_prev, nav_next],
    responsive: {
        0: {
            items: 1,
        }
    }
})

$('.hblog_slide').owlCarousel({
    loop: true,
    margin: 30,
    nav: false,
    dots: false,
    autoplay: true,
    autoplayTimeout: 5000,
    // navText: [nav_prev, nav_next],
    responsive: {
        0: {
            items: 1,
            margin: 8,
            stagePadding: 25,
        },
        600: {
            items: 3,
        }
    }
})

$('.tly_hdong_slide').owlCarousel({
    loop: true,
    margin: 30,
    nav: false,
    dots: false,
    mouseDrag: false,
    touchDrag: false,
    // autoplay: true,
    // autoplayTimeout: 5000,
    // navText: [nav_prev, nav_next],
    responsive: {
        0: {
            items: 1,
            margin: 8,
            stagePadding: 25,
            mouseDrag: true,
            touchDrag: true,
        },
        600: {
            items: 3,
        }
    }
})

$('.drelated_slide').owlCarousel({
    loop: true,
    margin: 30,
    nav: false,
    dots: false,
    mouseDrag: false,
    touchDrag: false,
    // autoplay: true,
    // autoplayTimeout: 5000,
    // navText: [nav_prev, nav_next],
    responsive: {
        0: {
            items: 1,
            margin: 8,
            stagePadding: 25,
            mouseDrag: true,
            touchDrag: true,
        },
        600: {
            items: 3,
        }
    }
})

// lazy 
document.addEventListener("touchstart", function () {
    $(".lazy_img").attr("src", function () {
        return $(this).attr("data-img");
    });
    $(".lazy_bg").attr("style", function () {
        return $(this).attr("data-bg");
    });
});
document.addEventListener("mouseover", function () {
    $(".lazy_bg").attr("style", function () {
        return $(this).attr("data-bg");
    });
    $(".lazy_img").attr("src", function () {
        return $(this).attr("data-img");
    });
});

// paginate nav
$('.pagination-box first').html(
    `<svg width="7" height="11" viewBox="0 0 7 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 5.5L5.83333 5.96046e-08L7 1.1L2.33333 5.5L7 9.9L5.83333 11L0 5.5Z" fill="currentColor"/>
    </svg>
    `
);
$('.pagination-box .last').html(
    `<svg width="7" height="11" viewBox="0 0 7 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 5.5L1.16667 5.96046e-08L-2.98023e-08 1.1L4.66667 5.5L-2.98023e-08 9.9L1.16667 11L7 5.5Z" fill="currentColor"/>
    </svg>
    `
);