#include<iostream>
using namespace std;
int main(){
    int t,n,y,r;
    cin>>t;
    for(int i=0; i<t; i++){
        cin>>n>>y>>r;
        int red=r;
        int yellow=y/2;
        int count=red+yellow;
        if(count>n) cout<<n<<endl;        
        else
        cout<<count<<endl;

    }
    return 0;

}

















































































































