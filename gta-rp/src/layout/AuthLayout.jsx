import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import Back from '../assets/images/auth.png';
import Left from '../assets/images/ui/left.png';
import Right from '../assets/images/ui/right.png';
import '../assets/styles/global.scss';
const AuthLayout = ({ children, title, subtitle, footer }) => {
    return (
        <div className="auth-container">
            <img className='back' src={Back} alt="" />
            <div className="auth-container-wrap">
                <div className="ellipse"></div>
                <h1 className='wrap-title'>
                    <p>👋</p>
                    <p>Добро пожаловать на <span>Project Name</span></p>
                </h1>
                <div className="auth-card">
                    <img className='left-image' src={Left} alt="" />
                    <img className='right-image' src={Right} alt="" />
                    <div className="form-navigation">
                        <NavLink to="/login" className="auth-link">Авторизация</NavLink>
                        <NavLink to="/register" className="auth-link">Регистрация</NavLink>
                        <NavLink to="/forgot-password" className="auth-link">Восстановление</NavLink>
                    </div>
                    <div className="main-information">
                        {title && <h2 className="text-2xl font-bold text-white mt-6">{title}</h2>}
                        {subtitle && <p className="text-gray-400 mt-2">{subtitle}</p>}
                    </div>

                    <div className="form-group">
                        {children}
                    </div>

                    {footer && (
                        <div className="mt-6 pt-6 border-t border-gta-gray text-center">
                            {footer}
                        </div>
                    )}
                    <div className="ellipse-bottom"></div>

                </div>
            </div>
        </div>
    );
};

export default AuthLayout;