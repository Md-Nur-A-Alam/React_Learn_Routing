import React from 'react';
import { FaBlog, FaHome } from 'react-icons/fa';
import { RiContactsFill } from 'react-icons/ri';
import { AiTwotoneSetting } from 'react-icons/ai';
import { NavLink } from 'react-router';

const SideBarContent = () => {
    return (
        <div>
            <ul className="menu w-full grow">
                {/* List item */}
                {/* Home Item */}
                <li>
                    <NavLink
                        to="/"
                        className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                        data-tip="Homepage"
                    >
                        <FaHome />
                        <span className="is-drawer-close:hidden">Homepage</span>
                    </NavLink>
                </li>

                {/* Blog NavLink */}
                <li>
                    <NavLink
                        to="/blog"
                        className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                        data-tip="Blog"
                    >
                        <FaBlog />
                        <span className="is-drawer-close:hidden">Blog</span>
                    </NavLink>
                </li>

                {/* Contact NavLink */}
                <li>
                    <NavLink
                        to="/contact"
                        className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                        data-tip="Contact"
                    >
                        <RiContactsFill />
                        <span className="is-drawer-close:hidden">Contact</span>
                    </NavLink>
                </li>

                {/* Settings NavLink */}
                <li>
                    <NavLink
                        to="/settings"
                        className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                        data-tip="Settings"
                    >
                        <AiTwotoneSetting />
                        <span className="is-drawer-close:hidden">Settings</span>
                    </NavLink>
                </li>


            </ul>
        </div>
    );
};

export default SideBarContent;