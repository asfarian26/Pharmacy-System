
const product = [
	{
		id: 1,
		image: 'icons/bbFormula.png',
		title: 'Baby Formula',
		price: 'RM30.00',
	},
	{
		id: 2,
		image: 'icons/bCare2.png',
		title: 'Body Care 2',
		price: 'RM19.99', // Removed extra '.00'
	},
	{
		id: 3,
		image: 'icons/bCare.png',
		title: 'Body Care 1',
		price: 'RM21.10',
	},
	{
		id: 4,
		image: 'icons/panadol2.png',
		title: 'Panadol',
		price: 'RM10.00',
	},
	{
		id: 5,
		image: 'icons/blackmores2.png',
		title: 'Blackmores 2',
		price: 'RM48.99',
	},
	{
		id: 6,
		image: 'icons/blackmores.png',
		title: 'Blackmores',
		price: 'RM50.00',
	},
	{
		id: 7,
		image: 'icons/bbFormula2.jpg',
		title: 'Baby Formula 2',
		price: 'RM49.00',
	},
];

const productGrid = document.getElementById('product-grid');

productGrid.innerHTML = product.map((item) => {
	

	const { image, title, price, id } = item;
    
 
	return `
		<div class="product-card">
			<div class="img-box">
				<img src="${image}" alt="${title}">
			</div>
			<div class="product-info">
				<p>${title}</p>
				<h2>${price}</h2>
				<button onclick="window.location.href='cart.html'">Add to Cart</button>
			</div>
		</div>
	`;
}).join('');