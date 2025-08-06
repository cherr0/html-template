/**************** 모바일에서 브라우저 하단베젤 고려 ****************/
let mvh = window.innerHeight * 0.01;
document.documentElement.style.setProperty('--vh', `${mvh}px`);

$(function(){

	var win = $(window);
	var vh = 0;
	$(window).load(function(){
		$('#header').addClass('load');
	});

	$(window).on('load resize',function(){
	// Hide Header on on scroll down
		var didScroll = false;
		var lastScrollTop = 0;
		var delta = 5;
		var navbarHeight = $('#header').outerHeight();

		$(window).scroll(function(event){
			//$('#header').addClass('scrolled');
			didScroll = true;
		});

		setInterval(function() {
			if (didScroll) {
				hasScrolled();
				didScroll = false;
			}
		}, 0);

		function hasScrolled() {
			var st = $(this).scrollTop();
			
			// Make sure they scroll more than delta
			if(Math.abs(lastScrollTop - st) <= delta)
				return;
			
			if (st > lastScrollTop && st > navbarHeight){
				// Scroll Down
				if($('#header').hasClass('active')){
				
				}else{
					$('#header').removeClass('nav-up').addClass('nav-down');
				}
				
			} else {
				// Scroll Up
				if(st + $(window).height() < $(document).height()) {
					$('#header').removeClass('nav-down').addClass('nav-up');
				}
			}
			
			lastScrollTop = st;
		}
	});

	$(window).on('load scroll', function(){
		$('#header').addClass('load');
	});

	$('#scrTop').click(function(e){
		//e.preventDefault();
		$('html, body').animate({scrollTop: '0'}, 650, 'easeInCubic');	
	});

	/* elements height 동일하게 */
	$(function(){
		function height_set(){
			var heights = $(".sameHeight").map(function (){
				return $(this).height();
			}).get();
			maxHeight = Math.max.apply(null, heights);
			$(".sameHeight").each(function(){
				$(this).height(maxHeight);
			});
		}
		height_set();
		$(window).on('load resize',function(){
			$(".sameHeight").removeAttr('style');
			height_set();
		});
	});

	// 230522 UPDATE
	
	/**************** POPUP ****************/
	if($('.popup_wrap').length){
		$('.pop_btn').click(function(e){
			$('.popup_wrap').toggleClass('on');
		});
	}

	/**************** ALLMENUBTN ****************/
	$('#header .allMenuBtn').click(function(){
		$('#header').toggleClass('active');
		$(this).toggleClass('on');
	});
	$('#header .dim').click(function(){
		$('#header').removeClass('active');
	});

	/**************** WH & BH HEADER ****************/
	var whzone = $('.whzone');
	if(whzone.length){
		$(document).on('scroll', function(e){
			let currentPos = $(this);
			let flag = false;
			for(var i=0;i<whzone.length;i++){
				var thisScroll = $(this).scrollTop();
				var whzoneOffset = $(whzone[i]).offset().top;
				var whzoneH = whzoneOffset + $(whzone[i]).height();
				
				if(thisScroll >= whzoneOffset && thisScroll < whzoneH){
					flag = true;
					break;
				}
			}
			if(flag){
				$('#header').addClass('wh');
			}else{
				$('#header').removeClass('wh');
			}
		});
	}

	/**************** WAVE TEXT ****************/
	$('.wave').each(function(i,e){
		var wave = $(this).children().clone();
		$(this).append(wave);
	});
	
	/**************** ONLY MOBILE SWIPER ****************/
	var m= matchMedia("screen and (max-width:1280px)"); 
	if(m.matches){
		$('.swiper_m').addClass('swiper');
		$('.swiper_m > ul').addClass('swiper-wrapper');
		$('.swiper_m > ul > li').addClass('swiper-slide');
	} else{
		$('.swiper_m').removeClass('swiper');
		$('.swiper_m > ul').removeClass('swiper-wrapper');
		$('.swiper_m > ul > li').removeClass('swiper-slide');
	}

	/**************** BROWSER WIDTH ****************/
	var width = $(window).width();
	$(window).on('resize', function() {
		if ($(this).width() !== width) {
			width = $(this).width();
			//location.reload();
		}
	});
	
	/**************** AOS ****************/
	AOS.init({duration: 700, offset: 200, easing: 'cubic-bezier(0.25, 1, 0.5, 1);'});
});

/**************** IMG RESIZING ****************/
$(window).on('load', function(){
	var allRemImg = $('.remImg');
	allRemImg.hide();
	for(i=0; i<allRemImg.length; i++){
		var remImg = allRemImg.eq(i);
		var remImgWidth= remImg[0].naturalWidth;
		remImg.css({'width' : remImgWidth + 'rem', 'display' : 'block'});
		allRemImg.show();
	}
});
