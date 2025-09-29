import { getServerSession } from "next-auth/next";
import { authOptions } from "../../lib/auth-config";

export default async function handler(req, res) {
  try {

    const clientTransactionsResponse = await fetch(
      `${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/method/client_transaction-stats`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
       
        }
      }
    );

    if (!clientTransactionsResponse.ok) {
      const errorText = await clientTransactionsResponse.text();
      console.error('Error fetching client transactions:', errorText);
      return res.status(500).json(
        { success: false, message: 'Failed to fetch transaction data' },
        { status: 500 }
      );
    }

    const clientTransactionsData = await clientTransactionsResponse.json();
    const clientTransactionsstats = clientTransactionsData?.data;


   console.log('clientTransactionsstats', clientTransactionsstats);
   
   
    
    

    return res.status(200).json({
      success: true,
      data: {
        total_transactions: clientTransactionsstats?.total_requests || 0,
        total_services: 18,
        total_departments: 8
      }
    });

  } catch (error) {
    console.error('Error in client-transaction-stats API:', error);
    return res.status(500).json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}