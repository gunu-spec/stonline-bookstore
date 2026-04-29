var cart = [];

document.addEventListener('DOMContentLoaded', function() {
  updC();
    
  var btns = document.querySelectorAll('.add-b');
    for(var i=0; i<btns.length; i++) {
      btns[i].addEventListener('click', function() {
          var id = this.getAttribute('data-id');
            var titl = this.getAttribute('data-titl');
          var pr = parseInt(this.getAttribute('data-pr'));
            addT(id, titl, pr);
        });
  }
    
  document.getElementById('chk-b').addEventListener('click', chkO);
    document.getElementById('clr-b').addEventListener('click', clrC);
    
  var lnks = document.querySelectorAll('.nav-link');
    for(var j=0; j<lnks.length; j++) {
      lnks[j].addEventListener('click', function(e) {
          e.preventDefault();
            var cat = this.getAttribute('data-cat');
          filtB(cat, this);
        });
  }
});

function addT(id, titl, pr) {
  var fnd = false;
    for(var i=0; i<cart.length; i++) {
      if(cart[i].id === id) {
          cart[i].qty += 1;
            fnd = true;
          break;
        }
  }
    
  if(!fnd) {
      cart.push({
          id: id,
            titl: titl,
          pr: pr,
            qty: 1
        });
  }
    
  updC();
    showN(titl + " added to cart");
}

function updC() {
  var cBox = document.getElementById('c-itm');
    var tBox = document.getElementById('tot-p');
    
  if (cart.length === 0) {
      cBox.innerHTML = '<p class="text-muted">Your cart is empty</p>';
        tBox.textContent = '₹0';
      return;
  }
    
  var html = '';
    var tot = 0;
    
  for(var i=0; i<cart.length; i++) {
      var item = cart[i];
        var iTot = item.pr * item.qty;
      tot = tot + iTot;
        
      html = html + "<div class='c-row'>" +
            "<div>" +
          "<span>" + item.titl + "</span><br>" +
            "<small class='text-muted'>₹" + item.pr + " x <span class='c-qty'>" + item.qty + "</span></small>" +
          "</div>" +
            "<div>" +
          "<strong>₹" + iTot + "</strong>" +
            "<button class='btn btn-sm btn-danger ms-2 rem-b' data-id='" + item.id + "'>x</button>" +
          "</div>" +
            "</div>";
  }
    
  cBox.innerHTML = html;
    tBox.textContent = '₹' + tot;
    
  var remBs = document.querySelectorAll('.rem-b');
    for(var j=0; j<remBs.length; j++) {
      remBs[j].addEventListener('click', function() {
          var id = this.getAttribute('data-id');
            remC(id);
        });
  }
}

function remC(id) {
  var nCart = [];
    for(var i=0; i<cart.length; i++) {
      if(cart[i].id !== id) {
          nCart.push(cart[i]);
        }
  }
    cart = nCart;
  updC();
    showN('Item removed from cart');
}

function clrC() {
  if (cart.length === 0) return;
    cart = [];
  updC();
    showN('Cart cleared');
}

function chkO() {
  if (cart.length === 0) {
      alert('Your cart is empty. Add some books before checkout.');
        return;
  }
    
  var tot = 0;
    var cnt = 0;
  for(var i=0; i<cart.length; i++) {
      tot = tot + (cart[i].pr * cart[i].qty);
        cnt = cnt + cart[i].qty;
  }
    
  alert("Order placed! Delivering to PCMC, Pune\n\nTotal items: " + cnt + "\nTotal amount: ₹" + tot + "\n\nThank you for shopping at Pune Book Depot!");
    
  cart = [];
    updC();
}

function showN(msg) {
  var notif = document.createElement('div');
    notif.className = 'alert alert-success alert-dismissible fade show position-fixed';
  notif.style.top = '20px';
    notif.style.right = '20px';
  notif.style.zIndex = '1050';
    notif.innerHTML = msg + " <button type='button' class='btn-close' data-bs-dismiss='alert'></button>";
    
  document.body.appendChild(notif);
    
  setTimeout(function() {
      if (notif.parentNode) {
          notif.remove();
        }
  }, 3000)
}

function filtB(cat, elem) {
  var bks = document.querySelectorAll('.b-item');
    var lnks = document.querySelectorAll('.nav-link');
    
  for(var i=0; i<lnks.length; i++) {
      lnks[i].classList.remove('active');
  }
    elem.classList.add('active');
    
  for(var j=0; j<bks.length; j++) {
      var bCat = bks[j].querySelector('.b-cat').textContent.replace('Category: ', '').trim().toLowerCase();
        
      if (cat === 'all' || bCat === cat.toLowerCase()) {
          bks[j].style.display = 'block';
        } else {
          bks[j].style.display = 'none';
        }
  }
}