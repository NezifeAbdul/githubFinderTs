
type UserCardProps = {
    image: string;
    name: string;
    username: string;
    email: string;
};

const UserCard = ({ image, name, username, email }: UserCardProps) => {

    return (
        <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
            <div className="user-card">
                <div className="user-card-img">
                    <img src={image} alt={name} />
                </div>

                <div className="user-card-info">
                    <h5>{name}</h5>
                    <p className="username">@{username}</p>
                    <p className="email">{email}</p>
                </div>
            </div>
        </div>
    );
};

export default UserCard;