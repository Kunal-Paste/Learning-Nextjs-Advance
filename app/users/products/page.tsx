const Products = async ({searchParams}) => {

    const searchParam = await searchParams;
    console.log(searchParam)

    const category = searchParam?.category || "all";
    const sort = searchParam?.sort || "default";
    const page = searchParam?.page || 1;
    


    return (
       <div>
           catogery is {category}, sorted in {sort}, page no. is {page}
       </div>
    )
}

export default Products;