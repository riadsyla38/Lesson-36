// $(window).ready(function(){
//     alert('It is w\orking!!')
// });

$('li').click(function(){
    alert('clicked');
});

$('#btn').click(function(){
   $('#h1').text('Testing test');
   $('#h1').append(' extra');
})

$('#myDiv').click(function(){
    $(this).addClass('clicked');
})
.find('span')
.attr('title','hover over me');

$('#btn3').click(function(){
    $('.hidden').show('fast');
});

$('#btn4').click(function(){
    $('.hidden').hide(slow);
});

$('.square').click(function(){
 $('.square').animate({
    'width':'200px',
    'height': '200px'
});
});

















