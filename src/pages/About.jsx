import React from 'react';
import { useLoaderData } from 'react-router-dom';


const About = () => {

    const users = useLoaderData();

    
    return (
        <div>
            <h1>This is the About Page</h1>
           {
            users.map(user => (
  <div key={user.id}>
    <h3>{user.name}</h3>
    <p>{user.email}</p>
  </div>
))
           }
        </div>
    );
};

export default About;