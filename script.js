$(document).ready(function() {
    
    // --- 1. Selectors ---
    $('#btn-basic-selectors').click(function() {
        $('span').removeClass('highlight'); 
        $('#myId').addClass('highlight'); 
        $('.myClass').addClass('highlight'); 
        $('span.myClass, #myId').addClass('highlight');
    });

    $('#btn-hierarchy').click(function() {
        $('#parentList *').removeClass('highlight');
        $('#parentList > .card').addClass('highlight'); // Direct child
        $('.prev-element + .next-element').addClass('highlight'); // next sibling
        $('.prev-element ~ input').addClass('highlight'); // any next sibling
    });

    $('#btn-filter').click(function() {
        $('.filter-list li').removeClass('highlight');
        $('.filter-list > li:first').addClass('highlight');
        $('.filter-list > li:last').addClass('highlight');
        $('.filter-list > li:eq(1)').addClass('highlight'); 
        $('.filter-list > li:even').css('border-left', '4px solid blue');
        $('.filter-list > li:not(:last)').css('opacity', '0.8');
    });

    $('#btn-attribute').click(function() {
        $('input[type="text"]').removeClass('highlight');
        $('input[data-season]').addClass('highlight'); 
        $('input[data-season="summer"]').css('border', '2px solid orange');
        $('input[data-season^="w"]').css('background-color', '#e0f2fe');
    });

    
    // --- 2. Attributes ---
    $('#btn-change-image').click(function() {
        $('#myImage').attr('src', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80');
        $('#myImage').attr('alt', 'Female Profile Picture');
    });

    $('#btn-remove-alt').click(function() {
        $('#myImage').removeAttr('alt');
        alert('Alt attribute removed from image! Inspect the DOM to verify.');
    });

    $('#btn-check-prop').click(function() {
        let isChecked = $('#myCheckbox').prop('checked');
        if (isChecked) alert("Thank you! Terms accepted.");
        else alert("Please accept the terms to proceed.");
    });

    $('#btn-toggle-check').click(function() {
        let isChecked = $('#myCheckbox').prop('checked');
        $('#myCheckbox').prop('checked', !isChecked);
    });

    $('#btn-disable-check').click(function() {
        let isDisabled = $('#myCheckbox').prop('disabled');
        $('#myCheckbox').prop('disabled', !isDisabled);
        $(this).text(isDisabled ? "Unfreeze Terms" : "Freeze Terms");
    });

    $('#btn-get-val').click(function() {
        $('#val-display').text($('#myInput').val());
    });

    $('#btn-set-val').click(function() {
        $('#myInput').val("Currently listening to Lofi Hip Hop 🎧");
        $('#btn-get-val').click();
    });


    // --- 3. Event Handling ---
    $('#mouseBox').mouseenter(function() {
        $('#mouse-status').text('Looking closer...');
        $(this).css({'transform': 'translateY(-5px)', 'box-shadow': '0 10px 25px rgba(0,0,0,0.1)'});
    }).mouseleave(function() {
        $('#mouse-status').text('Idle...');
        $(this).css({'transform': 'none', 'box-shadow': '0 2px 10px rgba(0,0,0,0.02)'});
    });

    $('#mouseBox').mousedown(function() {
        $(this).css('transform', 'scale(0.95)');
    }).mouseup(function() {
        $(this).css('transform', 'translateY(-5px)');
    });

    $('#btn-click').click(function() {
        $('#mouse-status').text('Added to Cart! 🛒');
    });

    $('#btn-dblclick').dblclick(function() {
        $('#mouse-status').text('Liked! ❤️');
    });

    let keyPressCount = 0;
    $('#keyboardInput').keypress(function() {
        keyPressCount++;
        $('#keypress-count').text(keyPressCount);
    });

    $('#keyboardInput').keydown(function(e) {
        $('#keydown-val').text(e.key);
    });

    $('#keyboardInput').keyup(function(e) {
        $('#keyup-val').text(e.key);
    });

    // Form Events
    $('#exampleForm').submit(function(e) {
        e.preventDefault();
        $('#form-status').text('Processing Order successfully! ✅');
    });

    $('#changeSelect').change(function() {
        $('#form-status').text('Shipping Method Updated: ' + $(this).val());
    });

    $('#focusInput').focus(function() {
        $(this).css('background-color', '#fef3c7');
    }).blur(function() {
        $(this).css('background-color', 'white');
    });

    function applyDiscount() {
        alert("20% Discount Applied! Your cart has been updated.");
    }
    $('#btn-on').on('click', applyDiscount);

    $('#btn-off').click(function() {
        $('#btn-on').off('click', applyDiscount);
        alert(".off() executed. The discount button has been disabled.");
    });


    // --- 4. Style Manipulation ---
    $('#btn-css-color').click(function() {
        $('#css-target').css({'color': '#ef4444', 'font-weight': 'bold'});
    });

    $('#btn-css-font').click(function() {
        let currentSize = parseInt($('#css-target').css('font-size'));
        $('#css-target').css({'font-size': (currentSize + 2) + 'px'});
    });

    $('#btn-add-class').click(function() {
        $('#class-target').addClass('highlight');
    });

    $('#btn-remove-class').click(function() {
        $('#class-target').removeClass('highlight');
    });

    $('#btn-toggle-class').click(function() {
        $('#class-target').toggleClass('highlight');
    });

    $('#btn-has-class').click(function() {
        let status = $('#class-target').hasClass('highlight') ? "is emphasized!" : "is NOT emphasized.";
        alert("The paragraph " + status);
    });

    $('#btn-theme-toggle').click(function() {
        $('body').toggleClass('dark-theme');
        $('#theme-container').toggleClass('dark-theme');
    });

    
    // --- 5. DOM Traversing ---
    $('#btn-parent').click(function() {
        $('.traverse-container *').removeClass('highlight');
        $('#child').parent().addClass('highlight');
    });

    $('#btn-parents').click(function() {
        $('.traverse-container *').removeClass('highlight');
        $('#child').parents('.traverse-container, .parent').addClass('highlight');
    });

    $('#btn-parents-until').click(function() {
        $('.traverse-container *').removeClass('highlight');
        $('#child').parentsUntil('#grandparent').addClass('highlight');
    });

    $('#btn-children').click(function() {
        $('#children-container > *').removeClass('highlight');
        $('#children-container').children('.card').addClass('highlight');
    });

    $('#btn-find').click(function() {
        $('#children-container > *').removeClass('highlight');
        $('#children-container').find('.special-child').addClass('highlight');
    });

    $('#btn-siblings').click(function() {
        $('#middle-sibling').siblings().toggleClass('highlight');
    });

    $('#btn-next').click(function() {
        $('#middle-sibling').next().toggleClass('highlight');
    });

    $('#btn-nextAll').click(function() {
        $('#middle-sibling').nextAll().toggleClass('highlight');
    });

    $('#btn-prev').click(function() {
        $('#middle-sibling').prev().toggleClass('highlight');
    });

    $('#btn-prevAll').click(function() {
        $('#middle-sibling').prevAll().toggleClass('highlight');
    });

    $('#btn-first').click(function() {
        $('#filter-list li').removeClass('highlight');
        $('#filter-list li').first().addClass('highlight');
    });

    $('#btn-last').click(function() {
        $('#filter-list li').removeClass('highlight');
        $('#filter-list li').last().addClass('highlight');
    });

    $('#btn-eq').click(function() {
        $('#filter-list li').removeClass('highlight');
        $('#filter-list li').eq(2).addClass('highlight');
    });

    $('#btn-filter-method').click(function() {
        $('#filter-list li').removeClass('highlight');
        $('#filter-list li').filter('.filter-target').addClass('highlight');
    });

    $('#btn-not').click(function() {
        $('#filter-list li').removeClass('highlight');
        $('#filter-list li').not('.filter-target').addClass('highlight');
    });

    // --- 6. Effects & 7. Animation Control ---
    $('#btn-show').click(function() { $('#basic-box').show(500); });
    $('#btn-hide').click(function() { $('#basic-box').hide(500); });
    $('#btn-toggle').click(function() { $('#basic-box').toggle(500); });

    $('#btn-fadeIn').click(function() { $('#fade-box').fadeIn(800); });
    $('#btn-fadeOut').click(function() { $('#fade-box').fadeOut(800); });
    $('#btn-fadeToggle').click(function() { $('#fade-box').fadeToggle(800); });
    $('#btn-fadeTo').click(function() { $('#fade-box').fadeTo(500, 0.5); });

    $('#btn-slideDown').click(function() { $('#slide-box').slideDown(800); });
    $('#btn-slideUp').click(function() { $('#slide-box').slideUp(800); });
    $('#btn-slideToggle').click(function() { $('#slide-box').slideToggle(800); });

    // Assuming #animate-box is absolutely positioned relative to .effect-container
    $('#btn-animate').click(function() {
        let containerWidth = $('.effect-container').width() - 150;
        $('#animate-box').animate({
            left: containerWidth + 'px',
            opacity: '0.6',
            width: '100px'
        }, 1500).animate({
            left: '0px',
            opacity: '1',
            width: '150px'
        }, 1500);
    });

    $('#btn-anim-start').click(function() {
        let box = $('#animate-box');
        let containerWidth = $('.effect-container').width() - 150;
        
        box.animate({ left: (containerWidth / 2) + 'px' }, 2000)
           .delay(500)
           .animate({ top: '100px' }, 2000)
           .animate({ left: '0px', top: '0px' }, 2000);
    });

    $('#btn-stop').click(function() {
        $('#animate-box').stop();
    });

    $('#btn-finish').click(function() {
        $('#animate-box').finish();
    });

    $('#btn-clearQueue').click(function() {
        $('#animate-box').clearQueue();
        alert("Animation Queue has been cleared!");
    });
});
