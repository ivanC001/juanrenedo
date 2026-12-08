/*=========================================
	# Preload Spinner
=========================================*/
$(window).on('load', function() {
	setTimeout(removeLoader, 200);
});

function removeLoader() {
	$(".preloadSpinner").fadeOut(100, function() {
		$(".preloadSpinner").remove();
	});
}
/*=========================================
	# Header
=========================================*/
$(window).scroll(function() {
	if ($(this).scrollTop() > 1) {
		$('header').addClass("sticky");
	} else {
		$('header').removeClass("sticky");
	}
});
/*=========================================
	# Back To Top
=========================================*/
$(window).scroll(function() {
	if ($(this).scrollTop() > 100) {
		$('.backtotop').fadeIn(100);
	} else {
		$('.backtotop').fadeOut(100);
	}
});
$('.backtotop').click(function() {
	$("html, body").animate({
		scrollTop: 0
	}, 100);
	return false;
});


$(document).ready(function($) {
	/*=========================================
		# Mobile Humbergur Menu
	=========================================*/
	// Nav Bar on Mobile
	$(".navbar .nav-item .nav-link").click(function() {
		$(".navbar-collapse").removeClass("show");
		$(".navbar-toggler").removeClass("cross");
	})
	$(document).on('click', 'body', function() {
		if ($(".navbar-collapse").hasClass("show")) {
			$(".navbar-collapse").removeClass("show");
			$(".navbar-toggler").removeClass("cross");
		}
	})
	$(".navbar-toggler").click(function() {
		$(".navbar-toggler").toggleClass("cross");
	});
	/*=========================================
		# Tabbing Section
	=========================================*/
	// Tabbing Active Button
	$('.tab button').click(function() {
		$('.tab button').removeClass("active");
		$(this).toggleClass("active");
	});
	// Tabbing
	$('.tablinks').click(function(event) {
		event.preventDefault();
		let showTargetId = $(this).data('id');
		$('.tabtarget').each(function() {
			if ($(this).hasClass(showTargetId)) {
				$(this).removeClass('d-none');
			} else {
				$(this).addClass('d-none');
			}
		});
	});

	/*=========================================
		# FAQ
	=========================================*/
	function close_accordion_section() {
		$('.accordion .accordion-section-title').removeClass('active');
		$('.accordion .accordion-section-content').slideUp(300).removeClass('open');
	}
	$('.accordion-section-title').click(function(e) {
		// Grab current anchor value
		var currentAttrValue = $(this).attr('href');
		if ($(e.target).is('.active')) {
			close_accordion_section();
		} else {
			close_accordion_section();
			// Add active class to section title
			$(this).addClass('active');
			// Open up the hidden content panel
			$('.accordion ' + currentAttrValue).slideDown(300).addClass('open');
		}
		e.preventDefault();
	});

	/*=========================================
		# Copyright year auto update
	=========================================*/
	$('#copy_rightYears').html(new Date().getFullYear());

	/*=========================================
		# Custom Regex
	=========================================*/
	$.validator.addMethod("completePhoneRegex", function(value, element) {
		return /^(\(?\+?[\d]{1,3}\)?)\s?([\d]{1,5})\s?([\d][\s\.-]?){6,7}$/.test(value);
	});
	$.validator.addMethod("phoneRegex", function(value, element) {
		return /^([\d]{1,5})\s?([\d][\s\.-]?){6,7}$/.test(value);
	});
	$.validator.addMethod("prefixRegex", function(value, element) {
		return /^(\(?\+?[\d\-]{1,5}\)?)$/.test(value);
	});
	$.validator.addMethod("nameRegex", function(value, element) {
		return /^[a-zA-Z\xC0-\uFFFF]+([ \-']{0,1}[a-zA-Z\xC0-\uFFFF]+){0,5}[.]{0,1}$/.test(value);
	});
	$.validator.addMethod("firstLastNameRegex", function(value, element) {
		return /^[a-zA-Z\xC0-\uFFFF]+([ \-']{1}[a-zA-Z\xC0-\uFFFF]+){1,5}[.]{0,1}$/.test(value);
	});


	/*=========================================
		# Registration Form
	=========================================*/
	if ($("#free-consultation-form").length) {
		$('#free-consultation-form').validate({
			errorPlacement: function(error, element) {
				return true;
			},
			rules: {
				f_name: {
					nameRegex: true,
					required: true,
					minlength: 3
				},
				countryCode: {
					prefixRegex: true,
					required: true
				},
				phone: {
					phoneRegex: true,
					required: true
				},
				email: {
					required: true,
					email: true
				},
			},
			submitHandler: function (form) {
				var formData = $('#free-consultation-form').serialize();
				let datos = {
					name: $('#f_name').val(),
					ccod: $('#countryCode').val(),
					phone: $('#phone').val(),
					email: $('#email').val(),
				}
				sessionStorage.setItem('regForm', JSON.stringify(datos))
				$.ajax({
					type: 'POST',
					url: 'assets/php/popup-form.php',
					dataType: "json",
					data: formData,
					success: function (data) {
						console.log(data);
						if (data.success) {
							$('.form-status').addClass('alert alert-success');
							$('.form-status').text(data.msj);
							$('.form-status').slideDown().delay(3000).slideUp();
							form.submit();
							$("#free-consultation-form").trigger("reset");
							window.location.href = 'upsell.html';
						} else {
							$('.form-status').addClass('alert alert-danger');
							$('.form-status').text(data.msj);
							$('.form-status').slideDown().delay(3000).slideUp();
						}
					},
					error: function (xhr, status, error) {
						console.log(`error: ${error}`);
						console.log(`status: ${status}`);
						$('.form-status').addClass('alert alert-danger');
						$('.form-status').text(`Algo anda mal...`);
						$('.form-status').slideDown().delay(3000).slideUp();
					}
				});
			}
		});
	}

	/*=========================================
		# Order Form
	=========================================*/
	let data = JSON.parse(sessionStorage.getItem('regForm'))
	if (data) {
		$('#order-form #f_name').val(data.name)
		$('#order-form #countryCode').val(data.ccod)
		$('#order-form #phone').val(data.phone)
		$('#order-form #email').val(data.email)
	}
	if ($("#order-form").length) {
		$("#order-form").validate({
			errorPlacement: function(error, element) {
				return true;
			},
			rules: {
				f_name: {
					firstLastNameRegex: true,
					required: true,
					minlength: 3
				},
				email: {
					required: true,
					email: true
				},
				countryCode: {
					prefixRegex: true,
					required: true,
				},
				phone: {
					phoneRegex: true,
					required: true,
				},
				billing_address: {
					required: true,
				},
				city: {
					required: true,
				},
				state: {
					required: true,
				},
				zip: {
					required: true,
				},
				country: {
					required: true,
				}
			},
			submitHandler: function(form) {
				var formData = $('#order-form').serialize();
				$.ajax({
					type: 'POST',
					url: 'assets/php/order-form.php',
					dataType: "json",
					data: formData,
					success: function(data) {
						if (data.success) {
							$('.form-status').addClass('alert alert-success');
							$('.form-status').text(data.msj);
							$('.form-status').slideDown().delay(3000).slideUp();
							$("#order-form").trigger("reset");
							window.location.href = 'order-confirmation.html';
						} else {
							$('.form-status').addClass('alert alert-danger');
							$('.form-status').text(data.msj);
							$('.form-status').slideDown().delay(3000).slideUp();
						}
					},
					error: function(xhr, status, error) {
						console.log(`error: ${error}`);
						console.log(`status: ${status}`);
						$('.form-status').addClass('alert alert-danger');
						$('.form-status').text('Algo anda mal...');
						$('.form-status').slideDown().delay(3000).slideUp();
					}
				});
			}
		});
	}

});