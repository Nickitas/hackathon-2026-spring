import { SatellitesMenuList } from '@/entities/satellite/ui/satellites-list'
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/shared/components/ui/sidebar'
import { Orbit } from 'lucide-react'

export const AppSidebar = () => {

    return (
        <Sidebar variant='sidebar' collapsible='icon'>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton>
                                    <Orbit className="w-6 h-6" />
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
                <SatellitesMenuList />
            </SidebarContent>
        </Sidebar>
    )
}