import React from 'react';
import * as LucideIcons from 'lucide-react';

const toPascalCase = (str) =>
    str.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('');

const Icon = ({ name, className }) => {
    if (!name) return null;
    // Handle edge cases or specific mapping if needed
    const iconName = toPascalCase(name);
    const LucideIcon = LucideIcons[iconName];

    if (!LucideIcon) {
        console.warn(`Icon "${name}" not found in lucide-react`);
        return null;
    }
    return <LucideIcon className={className} />;
};

export default Icon;
