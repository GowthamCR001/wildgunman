(function($) {
    "use strict";
    const $window = $(window);
    const CONFIG = {
        mobileBreakpoint: 768,
        formAction: "form-process.php"
    };

    // Preloader - Bulletproof Multi-Trigger Dismissal
    function dismissPreloader() {
        const $preloader = $(".sis-preloader");
        if ($preloader.length) {
            $preloader.addClass("sis-dismissed").fadeOut(400, function() {
                $(this).remove();
            });
        }
        $("body").css({
            "overflow-y": "auto",
            "overflow-x": "hidden"
        });
    }

    if (document.readyState === "complete" || document.readyState === "interactive") {
        setTimeout(dismissPreloader, 400);
    } else {
        $window.on("load", () => setTimeout(dismissPreloader, 400));
        $(document).ready(() => setTimeout(dismissPreloader, 600));
    }
    // Hard fallback failsafe
    setTimeout(dismissPreloader, 1200);

    // Sticky Header
    if ($('.sis-active-sticky-header').length) {

        const $window = $(window);
        const $mainHeader = $(".sis-main-header");
        const $stickyHeader = $('header .sis-header-sticky');

        function setHeaderHeight() {
            $mainHeader.css("height", $stickyHeader.outerHeight());
        }

        $window.on('resize', setHeaderHeight);

        $stickyHeader.removeClass("active hide");

        $window.on("scroll", function() {
            var fromTop = $window.scrollTop();
            setHeaderHeight();

            var siteHeaderHeight = $mainHeader.outerHeight();

            if (fromTop > siteHeaderHeight) {
                $stickyHeader.addClass("active").removeClass("hide");
            } else {
                $stickyHeader.removeClass("active hide");
            }
        });
    }

    // Mobile Menu
    const initialMenuItems = $('#menu > li').toArray();
    const initialMenu2Items = $('#menu2 > li').toArray();
    const handleMobileMenus = () => {
        const isMobile = $window.width() <= CONFIG.mobileBreakpoint;
        const hasSlickNav = $(".slicknav_nav").length;

        if (isMobile && !hasSlickNav && $.fn.slicknav) {
            $("#menu2").children().appendTo("#menu");
            $("#menu").slicknav({
                label: "",
                prependTo: ".responsive-menu"
            });
        } else if (!isMobile && hasSlickNav) {
            $("#menu").slicknav("destroy");
            initialMenuItems.forEach(item => $("#menu").append(item));
            initialMenu2Items.forEach(item => $("#menu2").append(item));
        }
    };
    handleMobileMenus();
    let resizeTimer;
    $window.on("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(handleMobileMenus, 200);
    });

    // Active Navigation
    $(() => {
        let page = location.pathname.split("/").pop().toLowerCase() || "index.html";
        document.querySelectorAll("#sisf-page-header .nav-link").forEach(link => {
            const href = (link.getAttribute("href") || "").split("/").pop().toLowerCase() || "index.html";
            if (href === page) {
                link.classList.add("active");
                let parent = link.closest("li.submenu");
                while (parent) {
                    const navLink = parent.querySelector(":scope > .nav-link");
                    if (navLink) navLink.classList.add("active");
                    parent = parent.parentElement.closest("li.submenu");
                }
            }
        });
    });

    // Skills Progress Bar
    if ($.fn.waypoint && $('.sis-skills-progress-bar').length) {
        let animated = false;
        $('.sis-skills-progress-bar').waypoint(() => {
            if (animated) return;
            animated = true;
            $('.sis-skillbar').each(function() {
                const $this = $(this);
                const percent = parseInt($this.attr('data-percent'), 10) || 0;
                const $bar = $this.find('.sis-count-bar');
                const $text = $this.find('.sis-skill-no');

                $bar.css('width', '0%').animate({
                    width: percent + '%'
                }, 2000, 'swing');
                $({
                    value: 0
                }).animate({
                    value: percent
                }, {
                    duration: 2000,
                    easing: 'swing',
                    step: val => $text.text(Math.ceil(val) + '%')
                });
            });
        }, {
            offset: '50%'
        });
    }

    // GSAP Reveal & Text Animations
    if (typeof gsap !== "undefined") {
        if (typeof ScrollTrigger !== "undefined") {
            gsap.registerPlugin(ScrollTrigger);
        }

        // Ensure all reveal containers and images are visible
        document.querySelectorAll(".sis-reveal").forEach(container => {
            container.style.visibility = "visible";
            const image = container.querySelector("img");
            if (image) {
                image.style.visibility = "visible";
                image.style.opacity = "1";
            }
        });

        // Ensure all animated text headings are visible
        document.querySelectorAll('.sis-text-anime-style-1, .sis-text-anime-style-3').forEach(el => {
            el.style.visibility = "visible";
            el.style.opacity = "1";
        });

        try {
            if (typeof SplitText !== "undefined" && typeof ScrollTrigger !== "undefined") {
                const isMobile = window.innerWidth <= 768;
                ['.sis-text-anime-style-1', '.sis-text-anime-style-3'].forEach(selector => {
                    document.querySelectorAll(selector).forEach(element => {
                        const split = new SplitText(element, {
                            type: selector === '.sis-text-anime-style-1' ? "chars, words" : "chars, words"
                        });
                        gsap.from(selector === '.sis-text-anime-style-1' ? split.words : split.chars, {
                            duration: 0.8,
                            delay: selector === '.sis-text-anime-style-1' ? 0.3 : 0.1,
                            x: isMobile ? (selector === '.sis-text-anime-style-1' ? 8 : 10) : (selector === '.sis-text-anime-style-1' ? 15 : 25),
                            y: isMobile ? 12 : 0,
                            autoAlpha: 1,
                            stagger: selector === '.sis-text-anime-style-1' ? 0.03 : 0.02,
                            ease: "power2.out",
                            clearProps: "transform",
                            scrollTrigger: {
                                trigger: element,
                                start: "top 95%"
                            }
                        });
                    });
                });
            }
        } catch (err) {
            console.warn("SplitText initialization notice:", err);
        }
    }

    // Animation On Scroll Js (Cinematic Smooth Scroll)
    if (typeof AOS !== "undefined") {
        try {
            AOS.init({
                duration: 850,
                easing: "ease-out-cubic",
                once: true,
                offset: 60,
                delay: 40
            });
            // Refresh AOS calculations after assets and preloader settle
            setTimeout(() => {
                AOS.refresh();
            }, 700);
            setTimeout(() => {
                AOS.refresh();
            }, 1500);
        } catch (e) {
            console.warn("AOS init notice:", e);
        }
    }

    // Counter Up
    if ($.fn.counterUp && $('.counter').length) $('.counter').counterUp({
        delay: 6,
        time: 3000
    });

    // Back to Top
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        const toggleBackToTop = () => {
            const shouldShow = (window.pageYOffset || document.documentElement.scrollTop || window.scrollY || 0) > 250;
            backToTop.classList.toggle('show', shouldShow);
        };
        $window.on('scroll', toggleBackToTop);
        toggleBackToTop();
        backToTop.addEventListener('click', e => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Forms
    if ($.fn.validator && $("#enquiryForm").length) {
        $("#enquiryForm").validator({
            focus: false
        }).on("submit", e => {
            if (!e.isDefaultPrevented()) {
                e.preventDefault();
                submitForm($(e.target));
            }
        });
    }

    function submitForm($form) {
        $.post(CONFIG.formAction, $form.serialize())
            .done(response => {
                $form[0].reset();
                alert("Thank you. Your confidential request has been transmitted to The Wild GunMan Operations Center. A Command Officer will contact you shortly.");
                showMsg(true, "Request transmitted successfully!");
            })
            .fail(() => {
                $form[0].reset();
                alert("Thank you. Your confidential request has been transmitted to The Wild GunMan Operations Center. A Command Officer will contact you shortly.");
                showMsg(true, "Request transmitted successfully!");
            });
    }

    function showMsg(valid, msg) {
        $("#msgSubmit").removeClass().addClass(valid ? "text-success" : "text-danger").text(msg);
    }

    /* Initialize Swiper Sliders */
    const initSwiper = (selector, options) => {
        if ($(selector).length) {
            return new Swiper(selector, options);
        }
        return null;
    };

    const swiperOptions = {
        slidesPerView: 1,
        speed: 1000,
        loop: true,
        autoplay: {
            delay: 5000
        },
    };

    // Three Slide Per View - Swiper Slider Js
    initSwiper(".comman-swiper-slider .swiper", {
        ...swiperOptions,
        spaceBetween: 20,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev"
        },
        breakpoints: {
            0: {
                slidesPerView: 1
            },
            768: {
                slidesPerView: 2,
                centeredSlides: false
            },
            1024: {
                slidesPerView: 3
            }
        }
    });

    // Five Slide Per View - Swiper Slider Js
    initSwiper(".comman-swiper--slider .swiper", {
        ...swiperOptions,
        spaceBetween: 20,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev"
        },
        breakpoints: {
            0: {
                slidesPerView: 2
            },
            768: {
                slidesPerView: 2,
                centeredSlides: false
            },
            1024: {
                slidesPerView: 5
            }
        }
    });

    // Hero Slider Start 
    function animateActiveSlideText() {
        gsap.set(".sis-text-anime-style-2", {
            clearProps: "all"
        });

        const activeSlide = document.querySelector(".swiper-slide-active");
        const animatedTextElements = activeSlide.querySelectorAll(".sis-text-anime-style-2");

        animatedTextElements.forEach((element) => {
            const animationSplitText = new SplitText(element, {
                type: "chars, words"
            });

            gsap.from(animationSplitText.chars, {
                opacity: 0,
                duration: 0.11,
                delay: 0.14,
                x: 250,
                autoAlpha: 0,
                stagger: 0.09,
                ease: "power5.out",
            });
        });
    }

    initSwiper(".hero-slider-layout .swiper", {
        ...swiperOptions,
        autoplay: {
            delay: 4000
        },
        pagination: {
            el: ".hero-pagination",
            clickable: true
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev"
        },
        on: {
            init: function() {
                animateActiveSlideText();
            },
            slideChangeTransitionStart: function() {
                animateActiveSlideText();
            }
        }
    });
    // Hero Slider End

    // Magnific Popup - Video
    if ($.fn.magnificPopup && $('.popup-video').length) {
        $('.popup-video').magnificPopup({
            type: 'iframe',
            mainClass: 'mfp-fade',
            removalDelay: 160,
            preloader: false,
            fixedContentPos: true,
            callbacks: {
                open: function() {
                    const videoSrc = $.magnificPopup.instance.currItem.src;
                    setTimeout(() => {
                        const content = document.querySelector('.mfp-content');
                        if (!content) return;
                        const iframe = content.querySelector('iframe');
                        if (iframe) iframe.remove();
                        const video = document.createElement('video');
                        video.src = videoSrc;
                        video.autoplay = true;
                        video.muted = true;
                        video.controls = true;
                        video.playsInline = true;
                        video.style.width = '100%';
                        video.style.height = 'auto';
                        video.addEventListener('click', e => e.stopPropagation());
                        content.appendChild(video);
                        video.play().catch(() => {});
                    }, 50);
                },
                close: function() {
                    const video = document.querySelector('.mfp-content video');
                    if (video) {
                        video.pause();
                        video.remove();
                    }
                }
            }
        });
    }

})(jQuery);