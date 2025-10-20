import axios from "axios"

class UsersApi {

    BASE_URL = process.env.MYCONTACT_WEB_BASE_URL

    async postAddContact(
        firstName: string,
        lastName: string,
        email: string,
        password: string
    ) {
        const res = await axios.post(`${this.BASE_URL}/users`, {
            "firstName": firstName,
            "lastName": lastName,
            "email": email,
            "password": password
        })
        return res.data
    }

}

export default new UsersApi()