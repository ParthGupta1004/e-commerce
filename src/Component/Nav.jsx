import {Link} from 'react-router'
import useStore from '../Store/Store'
function Nav()
{
    const wishlist = useStore((state) => state.wishlist)
    return(
        <div className='flex border-2 justify-between m-2 p-2 font-bold'>
            <h1 className='text-2xl'>E-Commerce Website</h1>
            <div className='flex gap-4 justify-center text-blue-400'>
            <Link to = "/AddProduct"> Add Product</Link>
            <Link to = "/Items">Items</Link>
            <Link to = "/Cart">Cart</Link>
            <span>WishList { wishlist.length > 0 ? wishlist.length : ""}</span>
        </div>
        </div>
    )
}

export default Nav