import { useState, useEffect } from "react";
import axios from "axios";

function ProductList(){
    const token = localStorage.getItem("token");
    let isAdmin = false;

    if (token) {
        const decoded = JSON.parse(atob(token.split(".")[1]));
        isAdmin = decoded.role === "admin";
    }

    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(1);
    const pageSize = 5;
 
    useEffect(() => {
        if (window.location.pathname !== "/login" && !localStorage.getItem("token")) {
            window.location.href = "/login";
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        const res = await axios.get("http://localhost:3000/product",
            { headers: { Authorization: `Bearer ${localStorage.getItem("token")}`} }
        ); 
        setProducts(res.data);
    };

    const totalPages = Math.ceil(products.length / pageSize);

    const paginatedProducts = products.slice(
        (page - 1) * pageSize,
        page * pageSize
    );

    const logout = () => {
        localStorage.removeItem("token");
        window.location.href = "/login";
    };


    return (
        <div className="container mt-4 justify-content-center align-items-center">
            
            <h2 className="mb-4">Products List</h2> 
 
            {isAdmin && (
                <button className="btn btn-success mb-3" onClick={() => window.location.href = "/add"}>
                    + Add Product
                </button>
            )} 

            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Stock</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {paginatedProducts.map((p) => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.price}</td>
                            <td>{p.category}</td>
                            <td>{p.stock}</td>
                            <td>{new Date(p.created_at).toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <nav className="pagination">
                <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                    <button className="page-link"
                    onClick={() => setPage(page - 1)}>
                        Previous
                    </button>
                </li>

                {Array.from({ length: totalPages }, (_, i) => (
                    <li key={i} 
                    className={`page-item ${page === i + 1 ? "active" : ""}`}>
                        <button className="page-link" onClick={() => setPage(i + 1)}>
                            {i + 1}
                        </button>
                    </li>
                ))}

                <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
                    <button className="page-link"
                    onClick={() => setPage(page + 1)}>
                        Next
                    </button>
                </li>

            </nav>

            <button className="btn btn-danger mt-5" onClick={logout}>Logout</button>

        </div>
    );

}

export default ProductList;