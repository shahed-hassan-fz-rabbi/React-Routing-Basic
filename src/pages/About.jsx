import React from 'react';
import { Link, useLoaderData } from 'react-router-dom';


const About = () => {

    const users = useLoaderData();

    
    return (
        <div>
            <h1>This is the About Page</h1>
           {
            users.map(user => (
            <div key={user.id}>
                
                <Link to = { `/user/${user.id}`}>
                {user.name}
                </Link>


            </div>
            ))
           }
        </div>
    );
};

export default About;