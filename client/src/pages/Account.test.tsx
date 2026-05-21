import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Account from "./Account";
import { trpc } from "@/lib/trpc";

// Mock the useAuth hook
vi.mock("@/_core/hooks/useAuth", () => ({
  useAuth: () => ({
    user: {
      id: 1,
      openId: "test-user",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "manus",
      role: "user",
      createdAt: new Date("2024-01-01"),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    loading: false,
    isAuthenticated: true,
    logout: vi.fn(),
  }),
}));

// Mock the trpc hooks
vi.mock("@/lib/trpc", () => ({
  trpc: {
    profile: {
      getAddresses: {
        useQuery: () => ({
          data: [
            {
              id: 1,
              userId: 1,
              fullName: "John Doe",
              phoneNumber: "+971501234567",
              streetAddress: "123 Main St",
              city: "Dubai",
              state: "Dubai",
              postalCode: "12345",
              country: "UAE",
              isDefault: true,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
          ],
          isLoading: false,
          refetch: vi.fn(),
        }),
      },
      createAddress: {
        useMutation: () => ({
          mutate: vi.fn(),
          isPending: false,
        }),
      },
      updateAddress: {
        useMutation: () => ({
          mutate: vi.fn(),
          isPending: false,
        }),
      },
      deleteAddress: {
        useMutation: () => ({
          mutate: vi.fn(),
          isPending: false,
        }),
      },
    },
  },
}));

describe("Account Page", () => {
  it("should render account page with user information", () => {
    render(<Account />);
    
    expect(screen.getByText("MY ACCOUNT")).toBeInTheDocument();
    expect(screen.getByText("PROFILE")).toBeInTheDocument();
    expect(screen.getByText("Test User")).toBeInTheDocument();
    expect(screen.getByText("test@example.com")).toBeInTheDocument();
  });

  it("should render shipping addresses section", () => {
    render(<Account />);
    
    expect(screen.getByText("SHIPPING ADDRESSES")).toBeInTheDocument();
    expect(screen.getByText("ADD ADDRESS")).toBeInTheDocument();
  });

  it("should display user addresses", () => {
    render(<Account />);
    
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("123 Main St")).toBeInTheDocument();
    expect(screen.getByText(/Dubai, Dubai 12345/)).toBeInTheDocument();
  });

  it("should show DEFAULT badge for default address", () => {
    render(<Account />);
    
    expect(screen.getByText("DEFAULT")).toBeInTheDocument();
  });
});
