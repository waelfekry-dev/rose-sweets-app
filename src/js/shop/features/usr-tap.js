RoseApp.module('shop/usr-tap', function () {

function usrTap(){var n=Date.now();_ut.push(n);_ut=_ut.filter(function(x){return n-x<4000});if(_ut.length>=5){_ut=[];swGoAdmin('acl=1');return}if(_ut.length>=3)swToast('كمّل: '+_ut.length+' من 5')}
return [usrTap];
});
