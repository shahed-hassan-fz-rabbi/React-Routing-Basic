import { useLoaderData } from "react-router-dom";


const UserDetails = () => {

    const user = useLoaderData();

    return (
        <div>
            <h1>User Details</h1>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            

            
        </div>
    );
};

export default UserDetails;