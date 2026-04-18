
import React, { useState } from 'react';
import axios from "axios";
import Swal from "sweetalert2";
import { MoonLoader } from 'react-spinners';
import UserCard from '../components/UserCard';
import Search from '../components/Search';

const Home = () => {
    const [users, setUsers] = useState<UsersType[]>([]);
    const [loader, setLoader] = useState<boolean>(false);

    type UsersType = {
        id: number;
        image: string;
        firstName: string;
        lastName: string;
        username: string;
        email: string;
    };

    const getUser = async (value: string) => {
        setLoader(true);

        try {
            const res = await axios
                .get(`https://dummyjson.com/users/search?q=${value}`)
                .then(res => {
                    setUsers(res.data.users);

                    if (res.data.users.length === 0) {
                        Swal.fire({ title: "User not found", icon: "warning" });
                    }

                    return res;
                });

            console.log(res);

        } catch (err) {
            Swal.fire({ title: "ERROR", icon: "error" });
        } finally {
            setLoader(false);
        }
    };

    return (
        <main className='main-con'>
            <Search sendKeyboard={getUser} />

            <div className="container card-con">
                {loader ? (
                    <div className="loader">
                        <MoonLoader size={120} />
                    </div>
                ) : (
                    <div className="row mt-4">
                        {users.map(user => (
                            <UserCard
                                key={user.id}
                                image={user.image}
                                name={`${user.firstName} ${user.lastName}`}
                                username={user.username}
                                email={user.email}
                            />
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}

export default Home