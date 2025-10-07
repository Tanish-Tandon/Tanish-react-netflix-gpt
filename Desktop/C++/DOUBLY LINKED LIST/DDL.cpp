#include <iostream>
#include <vector>
using namespace std;

class Node{
    public:
    int data;
    Node* next;
    Node* back;

    
    Node(int data1, Node* next1, Node* back1){
        data=data1;
        next=next1;
        back=back1;
    }

    
    Node(int data1){
        data=data1;
        next=nullptr;
        back=nullptr;
    }

};


Node* convertArrayToDLL(vector<int> &arr) {
    Node* head=new Node(arr[0]);
    Node* prev=head;
    for(int i=1;i<arr.size();i++){
        Node* temp=new Node(arr[i]);
        prev->next=temp;
        temp->back=prev;
        prev=temp;

    }

    return head;
}

void print(Node* head){
    while(head!=NULL){
        cout<< head->data<<" ";
        head=head->next;
    }
}
Node* deleteHead(Node* head){
    if(head==NULL || head->next==NULL){
        return NULL;
    }
    Node* prev=head;
    head=head->next;
    head->back=NULL;
    prev->next=NULL;
    delete prev;
    return head;
}

Node* deleteTail(Node* head){
    if(head==NULL || head->next==NULL){
    return NULL;
    }
    Node* temp=head;
    while(temp->next!=NULL){
        temp=temp->next;

    }
    Node* prev=temp->back;
    temp->back=nullptr;
    prev->next=nullptr;
    delete temp;
    return head;
}

Node* removeKthElement(Node* head, int k){
    if(head==NULL){
        return NULL;
    }
    int cnt=0;
    Node* temp=head;
    while(temp!=NULL){
        cnt++;
        if(cnt==k) break;
        temp=temp->next;

    }
    Node* prev=temp->back;
    Node* front=temp->next;
    if(prev==NULL && front==NULL){
        free(temp);
        return NULL;;
    }
    else if(prev==NULL){
        head = deleteHead(head);
        return head;
    }

    else if(front==NULL){
        head = deleteTail(head);
        return head;
    }
    prev->next=front;
    front->back=prev;
    temp->next=NULL;
    temp->back=NULL;
    delete(temp);
    return head;
    }

    void  deleteNode(Node* temp){
        Node* prev=temp->back;
        Node* front=temp->next;
        if(front==NULL){
            prev->next=NULL;
            temp->back=NULL;
            delete temp;
            return;

        }
        prev->next=front;
        front->back=prev;
        temp->next=temp->back=NULL;
        delete temp;
        return;
    }

    Node* insertBeforeHead(Node* head, int val){
        Node* newHead=new Node(val,head,nullptr);
        head->back=newHead;
        return newHead;
    }
    Node* InsertbeforeTail(Node* head, int val){
        if(head->next==NULL){
            return InsertbeforeTail(head,val);
        }
        Node* tail=head;
        while(tail->next!=NULL){
            tail=tail->next;

        }
        Node* prev=tail->back;
         Node* newNode=new Node(val,tail,prev);
         tail->back=newNode;
         prev->next=newNode;
         return head;

    }
    Node* insertBeforekthElement(Node* head,int k,int val){
        if(k==1){
            return insertBeforeHead(head, val);
        }
        Node* temp=head;
        int cnt=0;
        while(temp->next!=NULL){
            cnt++;
            if(cnt==k)break;
            temp=temp->next;

        }
        Node* prev=temp->back;
        Node* newNode=new Node(val,temp,prev);
        prev->next=newNode;
        temp->back=newNode;
        return head;


    }
    void insertBeforeNode(Node* temp,int val){
        Node* prev=temp->back;
     //   Node* temp=prev->next;//do not do this
        Node* newNode=new Node(val,temp,prev);
        prev->next=newNode;
        temp->back=newNode;

    
    }





int main(){
    vector<int>arr={1, 2, 3, 4, 5};
    Node* head=convertArrayToDLL(arr);
    

   // head=deleteHead(head);
  // head=deleteTail(head);
  //head=removeKthElement(head, 3);
  //deleteNode(head->next);
  //head=insertBeforeHead(head,20);
  //head=InsertbeforeTail(head, 30);
 // head=insertBeforekthElement(head,3,123);
    insertBeforeNode(head->next->next, 100);

    print(head);
    return 0;

}



