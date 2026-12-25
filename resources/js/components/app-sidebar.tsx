import { Link } from '@inertiajs/react';
import { BookOpen, ChartLine, CircleCheckBig, FolderGit2, Import, LayoutDashboardIcon, LayoutGrid, List, Users } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
  
    {
        title: 'Dashboard',
        href:  dashboard(),
        icon: ChartLine,
        items: [
            {
                title: 'RKAP VS Revenue',
                href: '/dashboard/revenue',
            },
            {
                title: 'Unbilled',
                 href: '/dashboard/unbilled',
            },
            {
                title: 'Summary Project',
                 href: '/dashboard/summary',
            },
            {
                title: 'Peta Sebaran Lokasi',
                href: '/dashboard/peta',
                //icon: MapPin
            },
        ],
    },
    {
        title: 'Daftar Project',
        href: '/projects',
        icon: List,
    },
     {
        title: 'Import Data',
        href: '#',
        icon: Import,
        items: [
            {
                title: 'Plan',
                href: '/rkaps',
            },
            {
                title: 'Replan',
                href: '/rkaps',
            },
            {
                title: 'Billed',
                href: '/rkaps',
            },
        ],
    },
    {
        title: 'Persetujuan',
        href: '/projects',
        icon: CircleCheckBig,
        items: [
            {
                title: 'Plan',
                href: '/rkaps',
            },
            {
                title: 'Replan',
                href: '/rkaps',
            }
           
        ],
    },
   
    {
        title: 'Master',
        href: '#',
        icon: LayoutGrid,
        items: [
            {
                title: 'RKAP',
                href: '/rkaps',
            },
            {
                title: 'Klien',
                href: '/rkaps',
            },
            {
                title: 'Lokasi',
                href: '/lokasi',
            },
        ],
    },
    {
        title: 'User Management',
        href: '#',
        icon: Users,
        items: [
            {
                title: 'User',
                href: '/rkaps',
            },
            {
                title: 'Role',
                href: '/rkaps',
            }
        ],
    } 
];


const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" className="h-14"  asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
