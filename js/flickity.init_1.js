document.addEventListener('DOMContentLoaded', function () {
    // Initialize all carousels
    var carousels = document.querySelectorAll('.cc_carousel');

    carousels.forEach(function (carousel) {
        var carouselWrap = carousel.closest('.cc_carousel');
        
        // Check if the data attribute is set to 'true' (indicating custom controls should be used)
        var useCustomControls = carouselWrap.getAttribute('data-use-custom-controls') === 'true';

		// Get ACF-controlled attributes from the HTML
        var cellAlign = carouselWrap.getAttribute('data-cell-align') || 'center';  // Default to 'center'
        var initialIndex = parseInt(carouselWrap.getAttribute('data-initial-index')) || 1;  // Default to 0

		var setAutoPlay = carouselWrap.getAttribute('data-carousel-autoplay') === 'false';
        

        // Initialize Flickity with or without default controls based on the custom controls setting
        var flkty = new Flickity(carousel, {
            cellAlign: cellAlign,
            contain: true,
            wrapAround: false,
            autoPlay: !setAutoPlay,
            prevNextButtons: !useCustomControls, // Only show default Flickity controls if custom controls are not being used
            pageDots: false,
			initialIndex: initialIndex,
        });

        // Handle custom controls if they exist
        if (useCustomControls) {
            var carouselId = carousel.id;
            var prevButton = document.querySelector('[data-carousel-id="' + carouselId + '"].cc_carousel--controls-prev');
            var nextButton = document.querySelector('[data-carousel-id="' + carouselId + '"].cc_carousel--controls-next');

            // Attach event listeners to the custom controls
            if (prevButton && nextButton) {
                prevButton.addEventListener('click', function () {
                    flkty.previous(); // Move to the previous slide
                });

                nextButton.addEventListener('click', function () {
                    flkty.next(); // Move to the next slide
                });
            }
        }
    });
});
