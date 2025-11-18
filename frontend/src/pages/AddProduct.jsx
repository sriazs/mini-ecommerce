import { useEffect, useState } from "react";
import axios from "axios";

function AddProduct() {
    const token = localStorage.getItem("token");
    let isAdmin = false;

    if (token) {
        const decoded = JSON.parse(atob(token.split(".")[1]));
        isAdmin = decoded.role === "admin";
    }

    useEffect(() => {
        if (!token) {
            window.location.href = "/login";
        }

        if (!isAdmin) {
            alert("Access denied — Only admin can add products");
            window.location.href = "/product";
        }
    }, []);

    const [name , setName ] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [stock , setStock] = useState("");


    const handleSubmit = async (e) => {
        e.preventDefault();

        await axios.post("http://localhost:3000/product", 
            {name, price, category, stock },
            { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
        );

        alert("Product added!");
        setName("");
        setPrice("");
        setCategory("");
        setStock("");
        window.location.href = "/product";
    };

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>

            <div className="card p-4 shadow" style={{ width: "400px" }}>
                <h2 className="form-lebel">Add New Product</h2>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">
                            Product Name
                        </label>
                        <input type="text" className="form-control" value={name} 
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            price
                        </label>
                        <input type="number" className="form-control"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)} 
                        required/>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Category</label>
                        <input type="text" className="form-control" 
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Stock</label>
                        <input type="number" className="form-control"
                            value={stock}
                            onChange={(e) => setStock(e.target.value)}
                            required
                        />
                    </div>
 
                    <button className="btn btn-primary w-40">Add Product</button>
                    <button type="button" className="btn btn-secondary w-40 ms-2"
                    onClick={() => window.location.href = "/product"}>Cancel
                    </button> 
                </form>
            </div>


        </div>
    )

}

export default AddProduct;
