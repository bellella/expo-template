import { AppHeader } from "@/components/app/app-container/AppHeader";
import { CustomScrollView } from "@/components/common/CustomScrollView";
import { Box } from "@/components/ui/box";
import React from "react";

interface AppContainerProps {
  showHeaderLogo?: boolean;
  showBackButton?: boolean;
  headerTitle?: string;
  headerLeft?: React.ReactNode;
  headerRight?: React.ReactNode;
  showHeaderCart?: boolean;
  showHeaderSearch?: boolean;
  children: React.ReactNode;
}

export function AppContainer({
  showHeaderLogo = false,
  showBackButton = false,
  headerTitle,
  headerLeft,
  headerRight,
  showHeaderCart = false,
  showHeaderSearch = false,
  children,
}: AppContainerProps) {
  return (
    <CustomScrollView stickyHeaderIndices={[0]} scrollVisible="always">
      <AppHeader
        title={headerTitle}
        left={headerLeft}
        right={headerRight}
        showBackButton={showBackButton}
        showLogo={showHeaderLogo}
        showCart={showHeaderCart}
        showSearch={showHeaderSearch}
      />
      <Box className="min-h-[calc(100vh-100px)] w-screen items-center">
        <Box className="min-h-full w-full max-w-[600px] self-center">
          {children}
        </Box>
      </Box>
    </CustomScrollView>
  );
}
