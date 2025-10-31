import Link from 'next/link'
import React from 'react'

const Hero = () => {
    return (
        <div className='flex-col items-center justify-center gap-y-4 py-20'>
            <div className='bg-neutral-400/20 backdrop-blur-lg rounded-full w-fit mx-auto px-4 py-1 text-sm'>
                Get started instanly with pulse pro
            </div>
            <h1 className='text-5xl text-neutral-700 text-center max-w-3xl mx-auto leading-snug pt-6'>
                Finalize anything and don't feel overwhelmed. Get your feel of accomplishment!
            </h1>

            <div className='flex items-center justify-center gap-x-4 gap-y-2 max-w-7xl mx-auto mt-10'>
                <Link href={"/sign-up"} className='px-4 py-2 rounded-full text-lg text-neutral-800 bg-neutral-200'>
                    Get Strated
                </Link>

                <Link href={"/sign-up"} className='px-4 py-2 rounded-full text-lg text-neutral-100 bg-neutral-800'>
                    Fuck me baddies
                </Link>
            </div>
        </div>
    )
}

export default Hero