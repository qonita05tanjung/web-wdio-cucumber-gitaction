import axios from "axios"

class ContactApi {

    async postAddContact(
        token: string,
        firstName: string,
        lastName: string,
        birthdate: string,
        email: string,
        phone: string,
        street1: string,
        street2: string,
        city: string,
        stateProvince: string,
        postalCode: string,
        country: string
    ) {
        const res = await axios.post(`${process.env.MYCONTACT_WEB_BASE_URL}/contacts`,
            {
                "firstName": firstName,
                "lastName": lastName,
                "birthdate": birthdate,
                "email": email,
                "phone": phone,
                "street1": street1,
                "street2": street2,
                "city": city,
                "stateProvince": stateProvince,
                "postalCode": postalCode,
                "country": country
            },
        {
            headers: {
                "Authorization" : `Bearer ${token}`
            }
        })
        return res.data
    }

    async getContact(token: string) {
        try {
            const res = await axios.get(`${process.env.MYCONTACT_API_BASE_URL}/contacts`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })
            return res.data
        }
        catch (error: any) {
            console.log(error.response.data)
            throw error
        }
    }

    async putContact(
        token: string,
        firstName: string,
        lastName: string,
        birthdate: string,
        email: string,
        phone: string,
        street1: string,
        street2: string,
        city: string,
        stateProvince: string,
        postalCode: string,
        country: string
    ){
        try {
            const res = await axios.put(`${process.env.MYCONTACT_API_BASE_URL}/contacts`, {
                "firstName": firstName,
                "lastName": lastName,
                "birthdate": birthdate,
                "email": email,
                "phone": phone,
                "street1": street1,
                "street2": street2,
                "city": city,
                "stateProvince": stateProvince,
                "postalCode": postalCode,
                "country": country
            }, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })
            return res.data
        }
        catch (error: any) {
            console.log(error.response.data)
            throw error
        }
    }

    async patchContact(
        token: string,
        value: {}
    ){
        try {
            const res = await axios.patch(`${process.env.MYCONTACT_API_BASE_URL}/contacts`, {
                value
            }, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })
            return res.data
        }
        catch (error: any) {
            console.log(error.response.data)
            throw error
        }
    }

    async deleteContact(token: string) {
        try {
            const res = await axios.delete(`${process.env.MYCONTACT_API_BASE_URL}/contacts`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })
            return res.data
        }
        catch (error: any) {
            console.log(error.response.data)
            throw error
        }
    }
}

export default new ContactApi