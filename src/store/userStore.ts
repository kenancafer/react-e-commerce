import { create } from "zustand";
import { persist } from "zustand/middleware";
interface Address {
  title: string;
  details: string;
}
interface UserState {
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  isAuthenticated: boolean;
  addresses: Address[];
  selectedIndex: number | null;
  editIndex: number | null;
  tempTitle: string;
  tempDetails: string;
  isAddingNew: boolean;

  setUser: (user: {
    firstName: string;
    lastName: string;
    email: string;
  }) => void;
  logout: () => void;

  setAddresses: (addresses: Address[]) => void;
  setSelectedIndex: (index: number | null) => void;
  setEditIndex: (index: number | null) => void;
  setTempTitle: (title: string) => void;
  setTempDetails: (details: string) => void;
  setIsAddingNew: (isAdding: boolean) => void;

  handleAddNewAddress: () => void;
  handleSaveNewAddress: () => void;
  handleEditAddress: (index: number) => void;
  handleSaveEdit: (index: number) => void;
  handleProceed: (toggleDropdown: (index: number) => void) => void;
  handleCancelEdit: () => void;
  handleCancelNewAddress: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      firstName: null,
      lastName: null,
      email: null,
      isAuthenticated: false,
      addresses: [],
      selectedIndex: null,
      editIndex: null,
      tempTitle: "",
      tempDetails: "",
      isAddingNew: false,

      setUser: (user) => {
        const storedAddresses = JSON.parse(
          localStorage.getItem(`addresses_${user.email}`) || "[]"
        );

        set({
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          isAuthenticated: true,
          addresses: storedAddresses,
        });
      },
      setAddresses: (addresses) => set({ addresses }),
      setSelectedIndex: (index) => set({ selectedIndex: index }),
      setEditIndex: (index) => set({ editIndex: index }),
      setTempTitle: (title) => set({ tempTitle: title }),
      setTempDetails: (details) => set({ tempDetails: details }),
      setIsAddingNew: (isAdding) => set({ isAddingNew: isAdding }),

      handleAddNewAddress: () => {
        set({
          isAddingNew: true,
          tempTitle: "",
          tempDetails: "",
        });
      },
      handleCancelEdit: () => {
        set({ editIndex: null, tempTitle: "", tempDetails: "" });
      },
      handleCancelNewAddress: () => {
        set({ isAddingNew: false, tempTitle: "", tempDetails: "" });
      },
      handleSaveNewAddress: () => {
        const {
          tempTitle,
          tempDetails,
          addresses,
          setAddresses,
          email,
          setIsAddingNew,
          setSelectedIndex,
        } = get();
        if (tempTitle.trim() && tempDetails.trim()) {
          const newAddress = { title: tempTitle, details: tempDetails };
          const updatedAddresses = [...addresses, newAddress];
          setAddresses(updatedAddresses);
          setIsAddingNew(false);
          setSelectedIndex(updatedAddresses.length - 1);
          if (email) {
            localStorage.setItem(
              `addresses_${email}`,
              JSON.stringify(updatedAddresses)
            );
          }
        } else {
          alert("Adres başlığı ve detayı boş bırakılamaz!");
        }
      },

      handleEditAddress: (index) => {
        const { addresses, setEditIndex, setTempTitle, setTempDetails } = get();
        setEditIndex(index);
        setTempTitle(addresses[index].title);
        setTempDetails(addresses[index].details);
      },

      handleSaveEdit: (index) => {
        const {
          tempTitle,
          tempDetails,
          addresses,
          email,
          setAddresses,
          setEditIndex,
        } = get();
        if (tempTitle.trim() && tempDetails.trim()) {
          const updatedAddresses = [...addresses];
          updatedAddresses[index] = { title: tempTitle, details: tempDetails };
          setAddresses(updatedAddresses);
          localStorage.setItem("addresses", JSON.stringify(updatedAddresses));
          setEditIndex(null);
          if (email) {
            localStorage.setItem(
              `addresses_${email}`,
              JSON.stringify(updatedAddresses)
            );
          }
        } else {
          alert("Adres başlığı ve detayı boş bırakılamaz!");
        }
      },

      handleProceed: (toggleDropdown) => {
        const { selectedIndex } = get();
        if (selectedIndex === null) {
          alert("Lütfen bir adres seçin!");
        } else {
          toggleDropdown(2);
        }
      },

      logout: () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        set({
          firstName: null,
          lastName: null,
          email: null,
          isAuthenticated: false,
          addresses: [],
          selectedIndex: null,
          editIndex: null,
          tempTitle: "",
          tempDetails: "",
          isAddingNew: false,
        });
      },
    }),
    {
      name: "user-storage",
    }
  )
);
