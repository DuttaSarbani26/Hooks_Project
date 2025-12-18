
export const endPoints = 
{
    auth : {
        signIn: `/auth/login`,
        signUp: `/auth/register`,
        profileDetails: `/auth/profile`,
        otp: `/auth/verify-otp`,
        updatePassword: `/auth/update-password`,
        resetEmail: `/auth/reset-password-link`,
        resetLink: `/auth/reset-password`
    },
    
    product : {
        create: `/api/post/create`,
        list: `/api/post/list`,
        update: `/api/post/update`,
        details: `/api/post`,
        delete: `/api/delete`
    }
}

//destructuring

export const endPoint = [
    endPoints.auth.signIn,
    endPoints.auth.signUp,
    endPoints.auth.profileDetails,
    endPoints.auth.otp,
    endPoints.product.create,
    endPoints.product.list,
    endPoints.auth.updatePassword,
    endPoints.auth.resetEmail,
    endPoints.auth.resetLink,
    endPoints.product.update,
    endPoints.product.details,
    endPoints.product.delete

]