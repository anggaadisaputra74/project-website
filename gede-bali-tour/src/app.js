document.addEventListener('alpine:init', () => {
    Alpine.data('products', () => ({
        items: [
            { id: 1, name: 'Bedugul Bali', img: '1.jpg', price: 650000 },
            { id: 2, name: 'Ubud Bali', img: '2.jpg', price: 450000 },
            { id: 3, name: 'Lempuyang Tample Bali', img: '3.jpg', price: 800000 },
            { id: 4, name: 'Kintamani Bali', img: '4.jpg', price: 750000 },
            { id: 5, name: 'Lovina Singaraja Bali', img: '5.jpg', price: 1000000 },
        ],
    }));

    Alpine.store('cart', {
        items: [],
        total: 0,
        quantity: 0,
        add(newItem) {
            // check apakah ada barang yang sama.
            const cartItem = this.items.find((item) => item.id === newItem.id);
            // jika belum ada atau cart-nya kosong 
            if (!cartItem) {
                this.items.push({ ...newItem, quantity: 1, total: newItem.price });
                this.quantity++;
                this.total += newItem.price;
            } else {
                // jika barang sudah ada, check apakah barang beda atau sama dengan ada yang di cart.
                this.items = this.items.map((item) => {
                    // jika barang-nya berbeda
                    if (item.id !== newItem.id) {
                        return item;
                    } else {
                        // jika barang-nya sudah ada, tambah quantity dan sub total-nya.
                        item.quantity++;
                        item.total = item.price * item.quantity;
                        this.quantity++;
                        this.total += item.price;
                        return item;
                    }
                })
            }

        },
        remove(id) {
            // ambil item yang mau di remove atau di hapus berdasarkan id-nya.
            const cartItem = this.items.find((item) => item.id === id);
            // jika item cart lebih dari satu.
            if (cartItem.quantity > 1) {
                // telusuri satu-satu.
                this.items = this.items.map((item) => {
                    // jika barang yang bukan di click.
                    if (item.id !== id) {
                        return item;
                    } else {
                        item.quantity--;
                        item.total = item.price * item.quantity;
                        this.quantity--;
                        this.total -= item.price;
                        return item;
                    }
                })
            } else if (cartItem.quantity === 1) {
                // jika barang-nya sisa satu.
                this.items = this.items.filter((item) => item.id !== id);
                this.quantity--;
                this.total -= cartItem.price;
            }
        }
    });
});


// konversi ke rupiah
const rupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(number);
}