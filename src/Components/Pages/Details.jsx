import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import NavBar from './NavBar';

function Details() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/products.json");
        const data = await response.json();
        const found = data.find((p) => p.id.toString() === id);
        setProduct(found);
      } catch (error) {
        console.error("Erreur lors du chargement :", error);
      }
    };
    fetchData();
  }, [id]);

  if (!product) return <p className="text-center mt-10">Chargement...</p>;

  return (
    
    <div>
        <NavBar></NavBar>
        <div className="max-w-5xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md flex flex-col md:flex-row gap-8">
        <div className="flex-1 flex justify-center items-center">
            <img
            src={`/${product.image_url}`}
            alt={product.name}
            className="w-full max-w-sm rounded-lg shadow"
            />
        </div>

        
        <div className="flex-1 flex flex-col justify-center">
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
            <p className="text-gray-700 mb-6">{product.description}</p>

            <p className="text-sm mb-2">
            <span className="font-semibold">Catégorie :</span>{" "}
            <span className="text-gray-600">{product.category}</span>
            </p>

            <p className="text-sm mb-6">
            <span className="font-semibold">Status :</span>{" "}
            <span
                className={`${
                product.availability === "IN_STOCK" ? "text-green-600" : "text-red-600"
                } font-medium`}
            >
                {product.availability === "OUT_OF_STOCK" ? "Disponible" : "Rupture de stock"}
            </span>
            </p>

            <div className="flex items-center justify-between">
            <span className="text-3xl font-bold text-blue-600">
                {product.price} €
            </span>
            </div>
            <Link
            to="/product"
            className="mt-6 inline-block text-blue-600 hover:underline"
            >
            ← Retour aux produits
            </Link>
        </div>
        </div>
    </div>
  );
}

export default Details;
