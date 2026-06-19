// script.js - RulRox
// catatan: semua function di sini cuma buat simulasi doang, gaada backend asli
// kalo ada yg aneh pas testing, biasanya gegara id di html ga ketemu sama yg dicari di sini

function rupiah(angka){
    return 'Rp ' + Number(angka).toLocaleString('id-ID');
}

var btnLogin = document.getElementById('btnLogin');
if(btnLogin){
    btnLogin.addEventListener('click', function(){
        var email = document.getElementById('emailLogin').value.trim();
        if(email.indexOf('@gmail.com') === -1){
            alert('Email harus menggunakan @gmail.com');
            return;
        }
        localStorage.setItem('rulroxEmail', email);
        window.location.href = 'profile.html';
    });
}

var namaUser = document.getElementById('namaUser');
if(namaUser){
    var emailUser = localStorage.getItem('rulroxEmail');
    if(emailUser){
        var nama = emailUser.split('@')[0];
        namaUser.innerHTML = nama;
        document.getElementById('emailUser').innerHTML = emailUser;
        document.getElementById('robloxName').innerHTML = nama;
    }
}

var btnLogout = document.getElementById('btnLogout');
if(btnLogout){
    btnLogout.addEventListener('click', function(){
        localStorage.removeItem('rulroxEmail');
        window.location.href = 'logout.html';
    });
}

var nominalCards = document.querySelectorAll('.nominal-card');
if(nominalCards.length > 0){
    var params = new URLSearchParams(window.location.search);
    var produk = params.get('produk');
    nominalCards.forEach(function(card){
        if(produk && card.dataset.robux === produk){
            document.querySelector('.nominal-card.selected').classList.remove('selected');
            card.classList.add('selected');
            document.getElementById('orderRobux').innerHTML = card.dataset.robux + ' Robux';
            document.getElementById('orderHarga').innerHTML = rupiah(card.dataset.harga);
        }
        card.addEventListener('click', function(){
            nominalCards.forEach(function(c){c.classList.remove('selected')});
            card.classList.add('selected');
            document.getElementById('orderRobux').innerHTML = card.dataset.robux + ' Robux';
            document.getElementById('orderHarga').innerHTML = rupiah(card.dataset.harga);

            // efek kecil biar ga kaku pas diklik, ilang sendiri abis 300ms
            card.style.transform = 'scale(0.97)';
            setTimeout(function(){ card.style.transform = ''; }, 150);
        });
    });
}

var dataGame = {
    fish:{
        judul:'Fish It',
        img:'img/fish-it.jpg',
        desc:'Fish It merupakan game memancing populer di Roblox. Pilih gamepass favorit untuk membantu petualangan memancing dan mengumpulkan ikan langka.',
        items:[
            {nama:'VIP Pass', harga:25000, img:'img/vip_pass.jpg'},
            {nama:'Small Luck', harga:30000, img:'img/small-luck.jpg'},
            {nama:'Founders Egg', harga:18000, img:'img/founders_egg.jpg'},
            {nama:'Auto Fish', harga:28000, img:'img/auto-fish.jpg'}
        ]
    },
    blox:{
        judul:'Blox Fruit',
        img:'img/blox-fruit.jpg',
        desc:'Blox Fruit cocok untuk pemain yang suka petualangan, kekuatan buah, dan pertarungan seru di dunia Roblox.',
        items:[
            {nama:'2x Mastery', harga:45000, img:'img/vip_pass.jpg'},
            {nama:'Fast Boats', harga:22000, img:'img/special-skin.jpg'},
            {nama:'Dark Blade', harga:75000, img:'img/premium-area.jpg'},
            {nama:'Fruit Notifier', harga:90000, img:'img/founders_egg.jpg'}
        ]
    },
    garden:{
        judul:'Grow Garden',
        img:'img/grow-garden.jpg',
        desc:'Grow Garden berisi permainan santai tentang menanam, merawat kebun, dan membuka item unik.',
        items:[
            {nama:'Premium Seed Pack', harga:20000, img:'img/premium-area.jpg'},
            {nama:'Lucky Harvest', harga:27000, img:'img/small-luck.jpg'},
            {nama:'Auto Watering', harga:32000, img:'img/auto-fish.jpg'},
            {nama:'Special Garden Skin', harga:15000, img:'img/special-skin.jpg'}
        ]
    },
    cdid:{
        judul:'CDID',
        img:'img/cdid.jpg',
        desc:'CDID cocok untuk pemain yang suka kendaraan, roleplay, dan eksplorasi jalanan.',
        items:[
            {nama:'VIP Garage', harga:35000, img:'img/vip_pass.jpg'},
            {nama:'Premium Car Slot', harga:40000, img:'img/premium-area.jpg'},
            {nama:'Special Plate', harga:12000, img:'img/special-skin.jpg'},
            {nama:'Auto Drive Pass', harga:30000, img:'img/auto-fish.jpg'}
        ]
    }
};

var gameAktif = 'fish';
var itemAktif = dataGame.fish.items[0];
var qty = 1;

function updateTotalGamepass(){
    var qtyText = document.getElementById('qtyText');
    var itemDipilih = document.getElementById('itemDipilih');
    var hargaGamepass = document.getElementById('hargaGamepass');
    var orderImg = document.getElementById('orderImg');

    if(qtyText){
        qtyText.innerHTML = qty;
    }
    if(itemDipilih){
        itemDipilih.innerHTML = itemAktif.nama + ' x' + qty;
    }
    if(hargaGamepass){
        hargaGamepass.innerHTML = rupiah(itemAktif.harga * qty);
    }
    if(orderImg){
        orderImg.src = itemAktif.img;
        orderImg.alt = itemAktif.nama;
    }
}

function tampilkanItemGame(gameKey){
    var wadah = document.getElementById('gameItems');
    if(!wadah){
        return;
    }

    var game = dataGame[gameKey];
    wadah.innerHTML = '';

    game.items.forEach(function(item, index){
        var kolom = document.createElement('div');
        kolom.className = 'col-6 col-md-4';

        var kartu = document.createElement('div');
        kartu.className = 'gp-item-card' + (index === 0 ? ' selected' : '');
        kartu.dataset.nama = item.nama;
        kartu.dataset.harga = item.harga;
        kartu.dataset.img = item.img;

        kartu.innerHTML =
            '<div class="gp-card-img-wrap"><img src="' + item.img + '" alt="' + item.nama + '" class="gp-card-img"></div>' +
            '<div class="gp-card-body"><div class="gp-card-name">' + item.nama + '</div><div class="gp-card-price">' + rupiah(item.harga) + '</div></div>';

        kartu.addEventListener('click', function(){
            document.querySelectorAll('.gp-item-card').forEach(function(i){
                i.classList.remove('selected');
            });
            kartu.classList.add('selected');
            itemAktif = item;
            qty = 1;
            updateTotalGamepass();
        });

        kolom.appendChild(kartu);
        wadah.appendChild(kolom);
    });

    itemAktif = game.items[0];
    qty = 1;
    updateTotalGamepass();
}

var gameThumbs = document.querySelectorAll('.game-thumb');
if(gameThumbs.length > 0){
    tampilkanItemGame(gameAktif);

    gameThumbs.forEach(function(item){
        item.addEventListener('click', function(){
            gameThumbs.forEach(function(g){g.classList.remove('active-game')});
            item.classList.add('active-game');

            gameAktif = item.dataset.game;
            var game = dataGame[gameAktif];

            document.getElementById('gameTitle').innerHTML = game.judul;
            document.getElementById('gameDesc').innerHTML = game.desc;
            if(document.getElementById('gameImg')){
                document.getElementById('gameImg').src = game.img;
                document.getElementById('gameImg').alt = game.judul;
            }

            tampilkanItemGame(gameAktif);
        });
    });
}

var plusQty = document.getElementById('plusQty');
var minusQty = document.getElementById('minusQty');
if(plusQty){
    plusQty.addEventListener('click', function(){
        qty++;
        updateTotalGamepass();
    });
}
if(minusQty){
    minusQty.addEventListener('click', function(){
        if(qty > 1){
            qty--;
            updateTotalGamepass();
        }
    });
}

var modalBeli = document.getElementById('modalBeli');
if(modalBeli){
    modalBeli.addEventListener('show.bs.modal', function(){
        var isiModal = modalBeli.querySelector('.modal-body');
        if(isiModal){
            isiModal.innerHTML = 'Pesanan <b>' + itemAktif.nama + '</b> untuk game <b>' + dataGame[gameAktif].judul + '</b> sebanyak <b>' + qty + '</b> berhasil masuk ke simulasi transaksi.<br>Total bayar: <b>' + rupiah(itemAktif.harga * qty) + '</b>';
        }
    });
}

var cariFaq = document.getElementById('cariFaq');
if(cariFaq){
    cariFaq.addEventListener('input', function(){
        var keyword = cariFaq.value.toLowerCase();
        var faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach(function(item){
            var teks = item.innerText.toLowerCase();
            if(teks.indexOf(keyword) !== -1){
                item.style.display = 'block';
            }else{
                item.style.display = 'none';
            }
        });
    });
}
