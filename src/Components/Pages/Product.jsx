import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import NavBar from './NavBar';
import axios from "axios";

function Product(){
    const nameUser = localStorage.getItem("name");
    //déclare une variable et initialise sous forme de tableau vide
    const [products , setProducts] = useState([]);
    const [item, setItem] = useState('');
    const [categorie , setCategorie] = useState('');
    const [status, setStatus] = useState('');
    const [pro, setPro] = useState();

    function handleCategorie(event){
        setCategorie(event.target.value);
    }

    function handleInput(event){
        setItem(event.target.value)
    }

    function handleStatus(event){
        setStatus(event.target.value)
    }
    
    const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };
    //Parcourt le tableau des produits
    const recherche = products.filter(article =>
        //convertit le nom du produit en minuscule et vérifie s'il contient un élément spécifique et le renvoie avec filter()
    article.name.toLowerCase().includes(item.toLowerCase()) &&
    (categorie === '' || article.category === categorie) && (status === '' || article.availability === status)
);
    
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('./products.json');
                const data = await response.json();
                setProducts(data);
            }
            catch(error)
            {
                console.error("Erreur lors de la récupération des données:", error);
            }
        };
        fetchData();
    }, []);
const fetcProduct = async () =>{
    const response = await axios('https://fakestoreapi.com/products');
    setPro(response.data);
}

const addProduct = async () =>{
    const response = await axios.post('https://fakestoreapi.com/products', {
        "id": 0,
        "title": "Shoes",
        "price": 600,
        "description": "This is description of a product",
        "category": "SHOES",
        "image": "http://example.com"
    });
    setPro([response.data]);
}
useEffect(() =>{
    addProduct();
}, []);

    return(
        <>
        <div>
            {
                !pro ? "Chargement en cours...": pro.map((produits) => <p key={produits.id}>{produits.title}</p>) 
            }
        </div>
        <NavBar></NavBar>
        <div className='flex justify-center mt-5'>
            <form className="max-w-sm mx-auto flex justify-center">
                
                <input value={item} onChange={handleInput} id="recherche" className="block w-60 p-2 mb-6 me-5 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50" placeholder='Rechercher un article'/>
                <select value={categorie} onChange={handleCategorie} id="categorie" className="w-100 me-5 bg-gray-50 border border-gray-300 text-gray-900 mb-6 text-sm rounded-lg focus:ring-blue-500">
                    <option selected>Rechercher une catégorie</option>
                    <option value="Tops">Tops</option>
                    <option value="Pants">Pants</option>
                    <option value="Outerwear">Outerwear</option>
                    <option value="Dresses">Dresses</option>
                    <option value="Skirts">Skirts</option>
                </select>

                <select value={status} onChange={handleStatus} id="categorie" className="bg-gray-50 border border-gray-300 text-gray-900 mb-6 text-sm rounded-lg focus:ring-blue-500">
                    <option selected>Status des articles</option>
                    <option value="IN_STOCK">IN_STOCK</option>
                    <option value="OUT_OF_STOCK">OUT_OF_STOCK</option>
                </select>
            </form>
        </div>
        <div className='grid grid-cols-3 md:gap-y-7 ml-15'>
            
            {recherche.length > 0 ? (
                recherche.map((product) => (
                <Link to={`/product/${product.id}`}>
                    <div className="w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
                    <a href="#">
                        <img className="p-8 rounded-t-lg w-full h-70 object-cover" src={product.image_url} alt="product image" />
                    </a>
                    <div className="px-5 pb-5" key={product.id}>
                        <a href="#">
                            <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">{product.name}</h5>
                        </a>
                        <div className="flex items-center justify-between">
                            <span className="text-3xl font-bold text-gray-900 dark:text-white">{product.category}</span>
                            <span className="text-3xl font-bold text-gray-900 dark:text-white">{product.price} €</span>
                        </div>
                        <div className="flex justify-center items-center mt-2.5 mb-5">
                            <div className="flex">
                                <svg className="w-4 h-4 text-yellow-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                                    <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"/>
                                </svg>
                                <svg className="w-4 h-4 text-yellow-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                                    <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"/>
                                </svg>
                                <svg className="w-4 h-4 text-yellow-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                                    <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"/>
                                </svg>
                                <svg className="w-4 h-4 text-yellow-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                                    <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"/>
                                </svg>
                                <svg className="w-4 h-4 text-yellow-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                                    <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"/>
                                </svg>
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <p className="text-sm mb-6">
                                <span className="font-semibold">Status :</span>{" "}
                                <span
                                    className={`${
                                    product.availability === "IN_STOCK" ? "text-green-600" : "text-red-600"
                                    } font-medium`}
                                >
                                    {product.availability === "OUT_OF_STOCK" ? "Rupture de stock" : "Disponible"}
                                </span>
                                </p>
                        </div>
                    </div>
                    </div>
            </Link>
            ))
            ) : (
                <p className="col-span-3 text-center text-gray-500">Aucun produit trouvé.</p>
            )}
        </div>
    </>
    )
}
export default Product
