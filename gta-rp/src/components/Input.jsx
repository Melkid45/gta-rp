import React from 'react'

const Input = ({
    label,
    error,
    icon,
    variant = 'default',
    className = '',
    ...props
}) => {
    const variants = {
        default: 'bg-gta-light border border-gta-gray text-white placeholder-gray-400',
        ghost: 'bg-transparent border-b border-gta-gray text-white placeholder-gray-500',
    };

    return (
        <div className="input-wrapper">
            <div className='input-wrap'>
                <label className='input-wrap-label' htmlFor="">
                    <img src={`/src/assets/images/icons/${icon}.svg`} alt="" />
                </label>
                <input
                    className={`
            ${variants[variant]}
            ${error ? 'border-gta-red focus:ring-gta-red' : ''}
            ${className}
          `}
                    {...props}
                />
            </div>
            {error && (
                <p className="errors">{error}</p>
            )}
        </div>
    )
}
export default Input;