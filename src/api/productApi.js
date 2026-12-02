async function getProduct(id) {
    const response = await fetch(`/api/products/${id}`);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
}

export {getProduct}
