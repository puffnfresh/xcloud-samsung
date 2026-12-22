# xcloud-samsung

Xbox Cloud Gaming as a Samsung TV.

The extension in this repository makes the Xbox Cloud Gaming website select
Samsung's servers for authentication. Those servers use mTLS. Import your
TV's certificate using `chrome://certificate-manager/clientcerts`.

## Certificate retrieval

Use something like [Vetro](https://github.com/andrearicci93/vetro) to get
access to your TV. Your private key will be in `/opt/usr/home/owner/.pki`.

You'll then need to rebuild the whole certificate chain.
