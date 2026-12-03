import { AuthContext } from "../contexts";
import { useContext } from "react";

// ei auth ekhon ejikono jaijai use kora jabe ! 

export const useAuth = () => {
    const {auth, setAuth} = useContext(AuthContext);

    return {auth, setAuth};
}
