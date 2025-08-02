import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function ErrorPage() {
    function goBack () {
        const navigate = useNavigate();
    }
    return (
        <div>
            <div className="hero bg-base-200 min-h-screen">
                <div className="hero-content text-center">
                    <div className="max-w-md">
                        <h1 className="text-5xl font-bold">Page not found</h1>
                        <p className="py-6">
                            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                            quasi. In deleniti eaque aut repudiandae et a id nisi.
                        </p>
                        <button onClick={() => navigate(-1)}  className="btn btn-primary">Go back</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
