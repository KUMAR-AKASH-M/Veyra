import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { Program, AnchorProvider, setProvider } from '@coral-xyz/anchor';
import { useMemo } from 'react';
import { PublicKey } from '@solana/web3.js';
// We would import the IDL from our generated types once compiled:
// import idl from '../../../../anchor/target/idl/veyra.json';
// import { Veyra } from '../../../../anchor/target/types/veyra';

const PROGRAM_ID = new PublicKey("Veyra11111111111111111111111111111111111111");

export function useVeyraProgram() {
  const { connection } = useConnection();
  const wallet = useWallet();

  const provider = useMemo(() => {
    if (!wallet.publicKey) return null;
    return new AnchorProvider(
      connection,
      wallet as any,
      AnchorProvider.defaultOptions()
    );
  }, [connection, wallet]);

  const program = useMemo(() => {
    if (!provider) return null;
    setProvider(provider);
    
    // We would initialize the program with the actual IDL here:
    // return new Program(idl as any, PROGRAM_ID, provider) as Program<Veyra>;
    
    // For now, return a mock object since we don't have the compiled IDL
    return {
      programId: PROGRAM_ID,
      provider,
      methods: {
        placePrediction: (outcome: any, amount: any) => ({
          accounts: (accs: any) => ({
            rpc: async () => console.log("Mock placePrediction tx", accs, outcome, amount)
          })
        })
      }
    };
  }, [provider]);

  return {
    program,
    provider,
    programId: PROGRAM_ID
  };
}
