/* Main JavaScript functionality for Dealer Mockup Website */

$(function () {
  'use strict';
  
  // Configuration constants
  const SLIDER_CONFIG = {
    base: {
      slidesToScroll: 1,
      arrows: true,
      infinite: true,
      autoplay: true,
      autoplaySpeed: 3000,
      dots: true
    },
    
    breakpoints: {
      xl: 1800,
      lg: 991,
      md: 768,
      sm: 576
    }
  };

  // Slider configurations with optimized responsive settings
  const sliderConfigs = {
    reviews: {
      ...SLIDER_CONFIG.base,
      slidesToShow: 5,
      responsive: [
        { breakpoint: SLIDER_CONFIG.breakpoints.xl, settings: { slidesToShow: 3 } },
        { breakpoint: SLIDER_CONFIG.breakpoints.lg, settings: { slidesToShow: 2 } },
        { breakpoint: SLIDER_CONFIG.breakpoints.sm, settings: { slidesToShow: 1 } }
      ]
    },
    
    team: {
      ...SLIDER_CONFIG.base,
      slidesToShow: 3,
      slidesToScroll: 3,
      autoplay: true,
      autoplaySpeed: 3000,
      arrows: true,
      dots: true,
      infinite: true,
      responsive: [
        { 
          breakpoint: SLIDER_CONFIG.breakpoints.md, 
          settings: { 
            slidesToShow: 2,
            slidesToScroll: 2
          } 
        },
        { 
          breakpoint: SLIDER_CONFIG.breakpoints.sm, 
          settings: { 
            slidesToShow: 2,
            slidesToScroll: 2
          } 
        }
      ]
    }
  };

  // Utility function to initialize sliders with error handling
  function initSlider(selector, config) {
    const $slider = $(selector);
    
    if (!$slider.length) {
      console.warn(`Slider element not found: ${selector}`);
      return;
    }

    try {
      // Handle conditional dots display
      $slider.on('init breakpoint', function (event, slick) {
        if (slick && slick.$dots) {
          slick.$dots[slick.slideCount <= slick.options.slidesToShow ? 'hide' : 'show']();
        }
      });
      
      $slider.slick(config);
    } catch (error) {
      console.error(`Failed to initialize slider ${selector}:`, error);
    }
  }

  // Initialize all sliders
  function initializeSliders() {
    Object.entries(sliderConfigs).forEach(([name, config]) => {
      initSlider(`.${name}-slider`, config);
    });
  }

  // Initialize when DOM is ready
  initializeSliders();
});